"""REST API views for Cambodia Print & Frame Pro POS backend."""
from datetime import timedelta
from django.conf import settings
from django.contrib.auth import authenticate, login, logout
from django.core.exceptions import PermissionDenied, ValidationError
from django.db import connection
from django.utils import timezone
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import AuditLog, Customer, Invoice, Payment, Shift, SyncOperation, User
from .permissions import can_approve_sensitive_action, require_pos_permission, user_has_permission
from .services import (
    checkout_atomic, log_audit, refund_invoice_atomic,
    verify_webhook_hmac, void_invoice_atomic
)


class HealthCheckView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def get(self, request):
        try:
            with connection.cursor() as cursor:
                cursor.execute('SELECT 1')
            db_ok = True
        except Exception:
            db_ok = False
        code = status.HTTP_200_OK if db_ok else status.HTTP_503_SERVICE_UNAVAILABLE
        return Response({'status': 'ok' if db_ok else 'degraded', 'database': db_ok}, status=code)


class LoginView(APIView):
    permission_classes = [AllowAny]
    throttle_scope = 'auth_login'

    def post(self, request):
        username = str(request.data.get('username', '')).strip()
        password = str(request.data.get('password', ''))
        if not username or not password:
            return Response({'error': 'Username and password are required.'}, status=status.HTTP_400_BAD_REQUEST)

        user_obj = User.objects.filter(username=username).first()
        now = timezone.now()
        max_attempts = max(1, min(20, int(user_obj.max_login_attempts))) if user_obj else 5
        base_lock_sec = max(30, min(3600, int(user_obj.lockout_seconds))) if user_obj else 120
        if user_obj and user_obj.locked_until and user_obj.locked_until > now:
            remain = int((user_obj.locked_until - now).total_seconds())
            log_audit(actor=user_obj, action='LOGIN_BLOCKED_LOCKOUT', entity_type='AUTH', result='DENIED')
            return Response(
                {
                    'code': 'LOCKED_OUT',
                    'attempts_used': max_attempts,
                    'max_attempts': max_attempts,
                    'remaining_attempts': 0,
                    'remaining_seconds': remain,
                    'error': f'Account locked due to too many wrong password attempts. Retry in {remain}s.',
                },
                status=status.HTTP_429_TOO_MANY_REQUESTS,
            )

        user = authenticate(request, username=username, password=password)
        if not user:
            attempts_used = 1
            remaining_attempts = max(0, max_attempts - 1)
            remaining_seconds = 0
            locked = False
            if user_obj:
                if user_obj.locked_until and user_obj.locked_until <= now and user_obj.failed_login_count >= max_attempts:
                    user_obj.failed_login_count = 0
                    user_obj.locked_until = None
                user_obj.failed_login_count += 1
                attempts_used = user_obj.failed_login_count
                if user_obj.failed_login_count >= max_attempts:
                    lock_sec = min(3600, max(600, base_lock_sec * 3)) if user_obj.failed_login_count >= max_attempts * 2 else base_lock_sec
                    user_obj.locked_until = now + timedelta(seconds=lock_sec)
                    locked = True
                    remaining_attempts = 0
                    remaining_seconds = lock_sec
                else:
                    remaining_attempts = max(0, max_attempts - user_obj.failed_login_count)
                user_obj.save(update_fields=['failed_login_count', 'locked_until'])
            log_audit(actor=user_obj, action='LOGIN_FAILED', entity_type='AUTH', reason=f'Invalid credentials for {username} (attempt {attempts_used}/{max_attempts})', result='FAILED')
            return Response(
                {
                    'code': 'LOCKED_OUT' if locked else 'INVALID_CREDENTIALS',
                    'locked': locked,
                    'attempts_used': attempts_used,
                    'max_attempts': max_attempts,
                    'remaining_attempts': remaining_attempts,
                    'remaining_seconds': remaining_seconds,
                    'error': (
                        f'Too many failed attempts ({attempts_used}/{max_attempts}). Account locked for {remaining_seconds}s.'
                        if locked
                        else f'Invalid credentials. ({remaining_attempts} of {max_attempts} attempts remaining)'
                    ),
                },
                status=status.HTTP_401_UNAUTHORIZED,
            )

        if user_obj:
            user_obj.failed_login_count = 0
            user_obj.locked_until = None
            user_obj.save(update_fields=['failed_login_count', 'locked_until'])

        login(request, user)
        log_audit(actor=user, action='LOGIN_SUCCESS', entity_type='AUTH', result='SUCCESS')
        return Response({
            'id': str(user.id),
            'username': user.username,
            'role': user.role,
            'branch_id': str(user.branch_id) if user.branch_id else None,
        })


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        log_audit(actor=request.user, action='LOGOUT', entity_type='AUTH', result='SUCCESS')
        logout(request)
        return Response({'ok': True})


class CheckoutView(APIView):
    permission_classes = [IsAuthenticated, require_pos_permission('POS_SELL')]

    def post(self, request):
        data = request.data
        idempotency_key = request.headers.get('Idempotency-Key') or str(data.get('idempotency_key', '')).strip()
        if not idempotency_key:
            return Response({'error': 'Idempotency-Key header or idempotency_key is required.'}, status=status.HTTP_400_BAD_REQUEST)
        if not request.user.branch:
            return Response({'error': 'User is not assigned to a branch.'}, status=status.HTTP_400_BAD_REQUEST)

        approver = None
        if data.get('approver_username') and data.get('approver_password'):
            cand = authenticate(request, username=data['approver_username'], password=data['approver_password'])
            if cand and can_approve_sensitive_action(cand, request.user, 'DISCOUNT'):
                approver = cand

        customer = None
        if data.get('customer_id'):
            customer = Customer.objects.filter(id=data['customer_id'], branch=request.user.branch).first()
        shift = Shift.objects.filter(branch=request.user.branch, cashier=request.user, status=Shift.STATUS_OPEN).first()

        try:
            invoice, deduplicated = checkout_atomic(
                actor=request.user,
                branch=request.user.branch,
                items=data.get('items', []),
                payment_method=str(data.get('payment_method', 'CASH')).upper(),
                paid_cents=int(data.get('paid_cents', 0)),
                idempotency_key=idempotency_key,
                exchange_rate=int(data.get('exchange_rate', 4100)),
                manual_discount_cents=int(data.get('manual_discount_cents', 0)),
                coupon_code=str(data.get('coupon_code', '')),
                customer=customer,
                shift=shift,
                approved_by=approver,
                notes=str(data.get('notes', '')),
            )
            return Response({
                'invoice_id': str(invoice.id),
                'invoice_number': invoice.invoice_number,
                'grand_total_cents': invoice.grand_total_cents,
                'grand_total_khr': invoice.grand_total_khr,
                'paid_cents': invoice.paid_cents,
                'balance_due_cents': invoice.balance_due_cents,
                'payment_status': invoice.payment_status,
                'deduplicated': deduplicated,
            }, status=status.HTTP_200_OK if deduplicated else status.HTTP_201_CREATED)
        except PermissionDenied as exc:
            return Response({'error': str(exc)}, status=status.HTTP_403_FORBIDDEN)
        except ValidationError as exc:
            return Response({'error': exc.message if hasattr(exc, 'message') else str(exc)}, status=status.HTTP_400_BAD_REQUEST)


class VoidInvoiceView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, invoice_id):
        approver = None
        if request.data.get('approver_username') and request.data.get('approver_password'):
            cand = authenticate(request, username=request.data['approver_username'], password=request.data['approver_password'])
            if cand and can_approve_sensitive_action(cand, request.user, 'VOID_INVOICE'):
                approver = cand
        try:
            inv = void_invoice_atomic(
                actor=request.user,
                invoice_id=invoice_id,
                reason=str(request.data.get('reason', '')),
                approved_by=approver,
            )
            return Response({'invoice_number': inv.invoice_number, 'status': inv.status, 'stock_restored': inv.stock_restored})
        except PermissionDenied as exc:
            return Response({'error': str(exc)}, status=status.HTTP_403_FORBIDDEN)
        except (ValidationError, Invoice.DoesNotExist) as exc:
            return Response({'error': str(exc)}, status=status.HTTP_400_BAD_REQUEST)


class RefundInvoiceView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, invoice_id):
        idempotency_key = request.headers.get('Idempotency-Key') or str(request.data.get('idempotency_key', '')).strip()
        if not idempotency_key:
            return Response({'error': 'Idempotency-Key is required for refunds.'}, status=status.HTTP_400_BAD_REQUEST)

        approver = None
        if request.data.get('approver_username') and request.data.get('approver_password'):
            cand = authenticate(request, username=request.data['approver_username'], password=request.data['approver_password'])
            if cand and can_approve_sensitive_action(cand, request.user, 'REFUND_INVOICE'):
                approver = cand
        try:
            refund, deduplicated = refund_invoice_atomic(
                actor=request.user,
                invoice_id=invoice_id,
                amount_cents=int(request.data.get('amount_cents', 0)),
                reason=str(request.data.get('reason', '')),
                idempotency_key=idempotency_key,
                approved_by=approver,
            )
            return Response({
                'refund_id': str(refund.id),
                'original_invoice_id': str(refund.original_invoice_id),
                'amount_cents': refund.amount_cents,
                'deduplicated': deduplicated,
            }, status=status.HTTP_200_OK if deduplicated else status.HTTP_201_CREATED)
        except PermissionDenied as exc:
            return Response({'error': str(exc)}, status=status.HTTP_403_FORBIDDEN)
        except (ValidationError, Invoice.DoesNotExist) as exc:
            return Response({'error': str(exc)}, status=status.HTTP_400_BAD_REQUEST)


class PaymentWebhookView(APIView):
    """HMAC-SHA256 authenticated Bakong / ABA PayWay settlement callback endpoint."""
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        sig = request.headers.get('X-POS-Webhook-Signature', '')
        if not verify_webhook_hmac(request.body, sig, getattr(settings, 'BAKONG_WEBHOOK_SECRET', '')):
            log_audit(actor=None, action='PAYMENT_WEBHOOK_INVALID_SIG', entity_type='PAYMENT', result='DENIED')
            return Response({'error': 'Invalid webhook signature.'}, status=status.HTTP_401_UNAUTHORIZED)

        inv_number = str(request.data.get('invoice_number', '')).strip()
        paid_cents = int(request.data.get('amount_cents', 0))
        provider_ref = str(request.data.get('provider_reference', '')).strip()
        if not inv_number or paid_cents <= 0 or not provider_ref:
            return Response({'error': 'Invalid payment callback payload.'}, status=status.HTTP_400_BAD_REQUEST)

        inv = Invoice.objects.filter(invoice_number=inv_number).first()
        if not inv:
            return Response({'error': 'Invoice not found.'}, status=status.HTTP_404_NOT_FOUND)

        if Payment.objects.filter(idempotency_key=f"gw:{provider_ref}").exists():
            return Response({'ok': True, 'deduplicated': True})

        Payment.objects.create(
            idempotency_key=f"gw:{provider_ref}",
            invoice=inv,
            amount_cents=paid_cents,
            amount_khr=inv.grand_total_khr,
            exchange_rate_snapshot=inv.exchange_rate_snapshot,
            payment_method='KHQR',
            provider_reference=provider_ref,
            verified_by_gateway=True,
            actor=inv.cashier,
            notes='Gateway HMAC-verified settlement',
        )
        inv.paid_cents = min(inv.grand_total_cents, inv.paid_cents + paid_cents)
        inv.balance_due_cents = max(0, inv.grand_total_cents - inv.paid_cents)
        inv.payment_status = Invoice.PAY_PAID if inv.balance_due_cents == 0 else Invoice.PAY_PARTIAL
        inv.save(update_fields=['paid_cents', 'balance_due_cents', 'payment_status', 'updated_at'])
        log_audit(actor=inv.cashier, branch=inv.branch, action='PAYMENT_VERIFIED_GATEWAY', entity_type='INVOICE', entity_id=inv.invoice_number, result='SUCCESS')
        return Response({'ok': True, 'payment_status': inv.payment_status})


class SyncPushView(APIView):
    """Offline synchronization queue receiver with conflict detection (never overrides newer server versions)."""
    permission_classes = [IsAuthenticated]

    def post(self, request):
        op_id = request.data.get('operation_id')
        idem_key = str(request.data.get('idempotency_key', '')).strip()
        entity_id = str(request.data.get('entity_id', '')).strip()
        base_version = request.data.get('base_version')
        if not idem_key or not entity_id:
            return Response({'error': 'idempotency_key and entity_id are required.'}, status=status.HTTP_400_BAD_REQUEST)

        existing = SyncOperation.objects.filter(idempotency_key=idem_key).first()
        if existing:
            return Response({'status': existing.status, 'deduplicated': True})

        # Conflict detection against authoritative server invoice version
        inv = Invoice.objects.filter(invoice_number=entity_id, branch=request.user.branch).first()
        if inv and base_version is not None and int(base_version) < inv.version:
            op = SyncOperation.objects.create(
                idempotency_key=idem_key, branch=request.user.branch, actor=request.user,
                operation_type=str(request.data.get('type', 'UPDATE')), entity_id=entity_id,
                base_version=int(base_version), payload=request.data.get('payload', {}),
                status=SyncOperation.STATUS_CONFLICT,
                error_message=f'Server version ({inv.version}) is newer than client base_version ({base_version}).',
                processed_at=timezone.now(),
            )
            return Response({'conflict': True, 'status': op.status, 'server_version': inv.version}, status=status.HTTP_409_CONFLICT)

        op = SyncOperation.objects.create(
            idempotency_key=idem_key, branch=request.user.branch, actor=request.user,
            operation_type=str(request.data.get('type', 'CREATE')), entity_id=entity_id,
            base_version=base_version, payload=request.data.get('payload', {}),
            status=SyncOperation.STATUS_SYNCED, processed_at=timezone.now(),
        )
        return Response({'ok': True, 'operation_id': str(op.operation_id), 'status': op.status}, status=status.HTTP_201_CREATED)


class AuditLogListView(APIView):
    permission_classes = [IsAuthenticated, require_pos_permission('AUDIT_VIEW')]

    def get(self, request):
        qs = AuditLog.objects.all().order_by('-created_at')
        if request.user.role not in ('SUPER_ADMIN', 'ACCOUNTANT') and request.user.branch_id:
            qs = qs.filter(branch_id=request.user.branch_id)
        rows = list(qs[:200].values(
            'id', 'created_at', 'staff_role', 'action', 'entity_type', 'entity_id', 'reason', 'result'
        ))
        return Response({'count': len(rows), 'results': rows})
