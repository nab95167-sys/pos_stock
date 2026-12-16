"""Server-authoritative POS business logic, atomic transactions, HMAC verification, and audit logging."""
import hashlib
import hmac
import re
import uuid
from decimal import Decimal
from django.core.exceptions import PermissionDenied, ValidationError
from django.db import transaction
from django.utils import timezone

from .models import (
    AuditLog, Branch, Customer, Discount, Inventory, Invoice, InvoiceItem,
    Payment, Product, Refund, Shift, StockMovement, User
)
from .permissions import ROLE_DISCOUNT_CAPS, can_approve_sensitive_action, user_has_permission

SENSITIVE_KEY_RE = re.compile(r'(pin|password|secret|token|cookie|authorization|cvv|pan)', re.IGNORECASE)


def redact_secrets(data):
    if isinstance(data, dict):
        return {k: ('[REDACTED]' if SENSITIVE_KEY_RE.search(str(k)) else redact_secrets(v)) for k, v in data.items()}
    if isinstance(data, list):
        return [redact_secrets(x) for x in data[:100]]
    return data


def round_khr_100(amount_khr: float) -> int:
    if amount_khr == 0:
        return 0
    return int(round(amount_khr / 100.0) * 100)


def usd_cents_to_khr(cents: int, exchange_rate: int = 4100) -> int:
    raw = (int(cents) * int(exchange_rate)) / 100.0
    return round_khr_100(raw)


def log_audit(*, actor: User | None, action: str, entity_type: str = 'SYSTEM', entity_id: str = '',
              branch: Branch | None = None, previous_values=None, updated_values=None,
              approved_by: User | None = None, reason: str = '', result: str = 'SUCCESS'):
    return AuditLog.objects.create(
        branch=branch or (actor.branch if actor else None),
        staff=actor,
        staff_role=actor.role if actor else 'ANONYMOUS',
        action=action,
        entity_type=entity_type,
        entity_id=str(entity_id or ''),
        previous_values=redact_secrets(previous_values) if previous_values is not None else None,
        updated_values=redact_secrets(updated_values) if updated_values is not None else None,
        approved_by=approved_by,
        reason=str(reason or '')[:500],
        result=result,
    )


def verify_webhook_hmac(raw_body: bytes, signature_hex: str, secret: str) -> bool:
    if not secret or not signature_hex:
        return False
    expected = hmac.new(secret.encode('utf-8'), raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected.lower(), signature_hex.strip().lower())


@transaction.atomic
def checkout_atomic(*, actor: User, branch: Branch, items: list[dict], payment_method: str,
                    paid_cents: int, idempotency_key: str, exchange_rate: int = 4100,
                    manual_discount_cents: int = 0, coupon_code: str = '',
                    customer: Customer | None = None, shift: Shift | None = None,
                    approved_by: User | None = None, notes: str = '') -> tuple[Invoice, bool]:
    """Server-authoritative atomic checkout with row-level inventory locking & idempotency."""
    if not user_has_permission(actor, 'POS_SELL'):
        log_audit(actor=actor, branch=branch, action='SALE_DENIED', entity_type='INVOICE', result='DENIED')
        raise PermissionDenied('User lacks POS_SELL permission.')

    existing = Invoice.objects.filter(idempotency_key=idempotency_key).first()
    if existing:
        return existing, True

    if not items:
        raise ValidationError('Cart cannot be empty.')
    if paid_cents < 0:
        raise ValidationError('Payment amount cannot be negative.')
    if manual_discount_cents < 0:
        raise ValidationError('Discount cannot be negative.')

    subtotal_cents = 0
    prepared_lines = []
    material_deductions: dict[uuid.UUID, Decimal] = {}

    for line in items:
        qty = int(line.get('quantity', 0))
        if qty <= 0 or qty > 100000:
            raise ValidationError('Invalid line item quantity.')
        product = Product.objects.select_related('linked_material').get(id=line['product_id'], is_active=True)

        if product.pricing_type == Product.PRICING_AREA:
            w = Decimal(str(line.get('width_meters', 0)))
            h = Decimal(str(line.get('height_meters', 0)))
            if w <= 0 or h <= 0:
                raise ValidationError('Area-based products require positive width and height.')
            area = (w * h).quantize(Decimal('0.001'))
            line_total_cents = int(round(Decimal(product.price_cents) * area * qty))
            deduct_qty = area * product.stock_deduction_qty * qty
        else:
            w, h = None, None
            line_total_cents = int(product.price_cents) * qty
            deduct_qty = product.stock_deduction_qty * qty

        subtotal_cents += line_total_cents
        prepared_lines.append({
            'product': product,
            'qty': qty,
            'w': w,
            'h': h,
            'unit_price_cents': product.price_cents,
            'line_total_cents': line_total_cents,
        })
        if product.track_stock and product.linked_material_id:
            material_deductions[product.linked_material_id] = (
                material_deductions.get(product.linked_material_id, Decimal('0')) + deduct_qty
            )

    # Apply coupon from authoritative DB
    coupon_cents = 0
    if coupon_code:
        coupon = Discount.objects.filter(code=coupon_code.strip().upper(), is_active=True).first()
        if not coupon:
            raise ValidationError('Invalid or inactive coupon code.')
        if subtotal_cents < coupon.min_order_cents:
            raise ValidationError('Order subtotal does not meet coupon minimum.')
        if coupon.discount_type == Discount.TYPE_PERCENT:
            coupon_cents = int(round((subtotal_cents * float(coupon.value)) / 100.0))
        else:
            coupon_cents = int(round(float(coupon.value) * 100))

    total_discount_cents = min(subtotal_cents, manual_discount_cents + coupon_cents)
    effective_pct = (total_discount_cents / subtotal_cents * 100.0) if subtotal_cents > 0 else 0.0
    max_pct = ROLE_DISCOUNT_CAPS.get(actor.role, 0)
    if effective_pct > max_pct + 0.001:
        if not approved_by or not can_approve_sensitive_action(approved_by, actor, 'DISCOUNT'):
            log_audit(
                actor=actor, branch=branch, action='DISCOUNT_APPROVAL_REQUIRED',
                entity_type='INVOICE', updated_values={'effective_pct': round(effective_pct, 2)},
                result='DENIED', reason='Discount exceeds role limit'
            )
            raise PermissionDenied(f'Manager approval required for discount ({effective_pct:.1f}% > {max_pct}%).')

    grand_total_cents = max(0, subtotal_cents - total_discount_cents)
    applied_paid_cents = min(grand_total_cents, int(paid_cents))
    balance_due_cents = max(0, grand_total_cents - applied_paid_cents)
    if grand_total_cents == 0 or applied_paid_cents >= grand_total_cents:
        pay_status = Invoice.PAY_PAID
    elif applied_paid_cents > 0:
        pay_status = Invoice.PAY_PARTIAL
    else:
        pay_status = Invoice.PAY_UNPAID

    # Lock & deduct inventory rows inside the same ACID transaction (prevents race conditions & negative stock)
    movements_to_create = []
    for mat_id in sorted(material_deductions.keys()):
        needed = material_deductions[mat_id]
        inv_row = Inventory.objects.select_for_update().get(branch=branch, material_id=mat_id)
        if inv_row.quantity_on_hand < needed:
            raise ValidationError(f'Insufficient stock for material {inv_row.material.name_en}.')
        qty_before = inv_row.quantity_on_hand
        inv_row.quantity_on_hand = qty_before - needed
        inv_row.version += 1
        inv_row.save(update_fields=['quantity_on_hand', 'version', 'updated_at'])
        movements_to_create.append((inv_row.material, qty_before, -needed, inv_row.quantity_on_hand))

    inv_num = f"INV-{timezone.localtime().strftime('%Y%m%d')}-{uuid.uuid4().hex[:6].upper()}"
    invoice = Invoice.objects.create(
        invoice_number=inv_num,
        idempotency_key=idempotency_key,
        branch=branch,
        customer=customer,
        customer_name=customer.name if customer else 'Walk-in Customer',
        cashier=actor,
        shift=shift,
        exchange_rate_snapshot=exchange_rate,
        subtotal_cents=subtotal_cents,
        discount_cents=total_discount_cents,
        grand_total_cents=grand_total_cents,
        grand_total_khr=usd_cents_to_khr(grand_total_cents, exchange_rate),
        paid_cents=applied_paid_cents,
        balance_due_cents=balance_due_cents,
        payment_method=payment_method,
        payment_status=pay_status,
        approved_by=approved_by,
        notes=notes[:300],
    )

    for line in prepared_lines:
        InvoiceItem.objects.create(
            invoice=invoice,
            product=line['product'],
            product_name=line['product'].name_en,
            pricing_type=line['product'].pricing_type,
            width_meters=line['w'],
            height_meters=line['h'],
            quantity=line['qty'],
            unit_price_cents=line['unit_price_cents'],
            line_total_cents=line['line_total_cents'],
        )

    for mat, q_before, q_chg, q_after in movements_to_create:
        StockMovement.objects.create(
            branch=branch,
            material=mat,
            movement_type='SALE_DEDUCTION',
            quantity_before=q_before,
            quantity_changed=q_chg,
            quantity_after=q_after,
            reference_id=invoice.invoice_number,
            reason=f'Sale deduction for {invoice.invoice_number}',
            actor=actor,
        )

    if applied_paid_cents > 0:
        Payment.objects.create(
            idempotency_key=f"init:{idempotency_key}",
            invoice=invoice,
            amount_cents=applied_paid_cents,
            amount_khr=usd_cents_to_khr(applied_paid_cents, exchange_rate),
            exchange_rate_snapshot=exchange_rate,
            payment_method=payment_method,
            verified_by_gateway=(payment_method == 'CASH'),
            actor=actor,
            notes='Initial checkout payment',
        )

    if customer:
        customer.total_spent_cents += grand_total_cents
        customer.outstanding_balance_cents += balance_due_cents
        customer.total_orders += 1
        customer.save(update_fields=['total_spent_cents', 'outstanding_balance_cents', 'total_orders', 'updated_at'])

    if shift and payment_method == 'CASH' and applied_paid_cents > 0:
        shift.cash_sales_cents += applied_paid_cents
        shift.expected_cash_cents += applied_paid_cents
        shift.save(update_fields=['cash_sales_cents', 'expected_cash_cents'])

    log_audit(
        actor=actor, branch=branch, action='SALE_COMPLETED', entity_type='INVOICE',
        entity_id=invoice.invoice_number,
        updated_values={
            'grand_total_cents': grand_total_cents,
            'discount_cents': total_discount_cents,
            'paid_cents': applied_paid_cents,
            'balance_due_cents': balance_due_cents,
        },
        approved_by=approved_by, reason=f'Checkout {invoice.invoice_number}', result='SUCCESS'
    )
    return invoice, False


@transaction.atomic
def void_invoice_atomic(*, actor: User, invoice_id, reason: str, approved_by: User | None = None) -> Invoice:
    if not reason or len(reason.strip()) < 3:
        raise ValidationError('A valid void reason (min 3 characters) is required.')
    if not user_has_permission(actor, 'VOID_INVOICE'):
        if not approved_by or not can_approve_sensitive_action(approved_by, actor, 'VOID_INVOICE'):
            log_audit(actor=actor, action='INVOICE_VOID_DENIED', entity_type='INVOICE', entity_id=str(invoice_id), result='DENIED')
            raise PermissionDenied('VOID_INVOICE permission or Manager approval is required.')

    invoice = Invoice.objects.select_for_update().get(id=invoice_id)
    if invoice.status == Invoice.STATUS_CANCELLED or invoice.stock_restored:
        raise ValidationError('Invoice is already cancelled or stock was already restored.')

    # Restore exact deducted stock movements once (never guess from current product setup)
    sale_moves = list(StockMovement.objects.filter(reference_id=invoice.invoice_number, movement_type='SALE_DEDUCTION'))
    has_tracked_items = invoice.items.filter(product__track_stock=True).exists()
    legacy_missing_movement = (len(sale_moves) == 0 and has_tracked_items)

    for sm in sale_moves:
        inv_row = Inventory.objects.select_for_update().get(branch=invoice.branch, material=sm.material)
        restore_qty = abs(sm.quantity_changed)
        qty_before = inv_row.quantity_on_hand
        inv_row.quantity_on_hand = qty_before + restore_qty
        inv_row.version += 1
        inv_row.save(update_fields=['quantity_on_hand', 'version', 'updated_at'])
        StockMovement.objects.create(
            branch=invoice.branch, material=sm.material, movement_type='VOID_RESTORE',
            quantity_before=qty_before, quantity_changed=restore_qty, quantity_after=inv_row.quantity_on_hand,
            reference_id=invoice.invoice_number, reason=f'Void restore: {reason.strip()}', actor=actor
        )

    prev_balance = invoice.balance_due_cents
    invoice.status = Invoice.STATUS_CANCELLED
    invoice.payment_status = 'CANCELLED'
    invoice.stock_restored = not legacy_missing_movement
    invoice.balance_due_cents = 0
    invoice.approved_by = approved_by or actor
    invoice.version += 1
    invoice.save(update_fields=['status', 'payment_status', 'stock_restored', 'balance_due_cents', 'approved_by', 'version', 'updated_at'])

    if legacy_missing_movement:
        log_audit(
            actor=actor, branch=invoice.branch, action='INVOICE_VOID_LEGACY_NO_MOVEMENT', entity_type='INVOICE',
            entity_id=invoice.invoice_number,
            updated_values={'status': 'CANCELLED', 'stock_restored': False, 'legacy_missing_movement': True},
            approved_by=approved_by, reason='Legacy sale lacked original SALE_DEDUCTION movement; flagged for manual stock review', result='WARN'
        )

    if invoice.customer and prev_balance > 0:
        invoice.customer.outstanding_balance_cents = max(0, invoice.customer.outstanding_balance_cents - prev_balance)
        invoice.customer.save(update_fields=['outstanding_balance_cents', 'updated_at'])

    log_audit(
        actor=actor, branch=invoice.branch, action='INVOICE_VOIDED', entity_type='INVOICE',
        entity_id=invoice.invoice_number, previous_values={'status': 'COMPLETED', 'balance_due_cents': prev_balance},
        updated_values={'status': 'CANCELLED', 'stock_restored': True},
        approved_by=approved_by, reason=reason.strip(), result='SUCCESS'
    )
    return invoice


@transaction.atomic
def refund_invoice_atomic(*, actor: User, invoice_id, amount_cents: int, reason: str,
                          idempotency_key: str, approved_by: User | None = None) -> tuple[Refund, bool]:
    if not reason or len(reason.strip()) < 3:
        raise ValidationError('A valid refund reason (min 3 characters) is required.')
    if not user_has_permission(actor, 'REFUND_INVOICE'):
        if not approved_by or not can_approve_sensitive_action(approved_by, actor, 'REFUND_INVOICE'):
            log_audit(actor=actor, action='INVOICE_REFUND_DENIED', entity_type='INVOICE', entity_id=str(invoice_id), result='DENIED')
            raise PermissionDenied('REFUND_INVOICE permission or Manager approval is required.')

    existing = Refund.objects.filter(idempotency_key=idempotency_key).first()
    if existing:
        return existing, True

    invoice = Invoice.objects.select_for_update().get(id=invoice_id)
    if invoice.status == Invoice.STATUS_CANCELLED:
        raise ValidationError('Cannot refund a cancelled invoice.')

    remaining_refundable = invoice.paid_cents - invoice.refunded_cents
    if amount_cents <= 0 or amount_cents > remaining_refundable:
        raise ValidationError(f'Refund amount exceeds refundable balance ({remaining_refundable} cents).')

    refund = Refund.objects.create(
        idempotency_key=idempotency_key,
        original_invoice=invoice,
        amount_cents=amount_cents,
        amount_khr=usd_cents_to_khr(amount_cents, invoice.exchange_rate_snapshot),
        exchange_rate_snapshot=invoice.exchange_rate_snapshot,
        payment_method=invoice.payment_method,
        reason=reason.strip(),
        processed_by=actor,
        approved_by=approved_by,
    )
    prev_refunded = invoice.refunded_cents
    invoice.refunded_cents += amount_cents
    invoice.version += 1
    invoice.save(update_fields=['refunded_cents', 'version', 'updated_at'])

    log_audit(
        actor=actor, branch=invoice.branch, action='INVOICE_REFUNDED', entity_type='INVOICE',
        entity_id=invoice.invoice_number, previous_values={'refunded_cents': prev_refunded},
        updated_values={'refunded_cents': invoice.refunded_cents, 'refund_id': str(refund.id)},
        approved_by=approved_by, reason=reason.strip(), result='SUCCESS'
    )
    return refund, False
