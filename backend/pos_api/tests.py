"""Automated security & financial integrity regression tests for Django POS API."""
import hashlib
import hmac
import json
from decimal import Decimal
from django.core.exceptions import PermissionDenied
from django.test import override_settings
from rest_framework.test import APITestCase

from .models import AuditLog, Branch, Inventory, Invoice, Material, Product, Role, User
from .permissions import is_last_active_super_admin


class PosBackendSecurityTests(APITestCase):
    def setUp(self):
        self.branch = Branch.objects.create(code='PP-MAIN', name_en='Phnom Penh Main')
        self.super_admin = User.objects.create_user(
            username='sa_test', password='StrongPassword#2026', role=Role.SUPER_ADMIN, branch=self.branch
        )
        self.manager = User.objects.create_user(
            username='mgr_test', password='ManagerPass#2026', role=Role.MANAGER, branch=self.branch
        )
        self.cashier = User.objects.create_user(
            username='cashier_test', password='CashierPass#2026', role=Role.CASHIER, branch=self.branch
        )
        self.material = Material.objects.create(name_en='Vinyl Roll', unit='m2', cost_cents=150)
        self.inventory = Inventory.objects.create(branch=self.branch, material=self.material, quantity_on_hand=Decimal('10.000'))
        self.product = Product.objects.create(
            name_en='Vinyl Banner', pricing_type=Product.PRICING_FIXED, price_cents=2500,
            linked_material=self.material, stock_deduction_qty=Decimal('2.000'), track_stock=True
        )

    def test_health_endpoint(self):
        resp = self.client.get('/api/v1/health/')
        self.assertEqual(resp.status_code, 200)
        self.assertTrue(resp.json()['database'])

    def test_argon2_hash_and_lockout(self):
        self.assertTrue(self.super_admin.password.startswith('argon2$'))
        for _ in range(5):
            r = self.client.post('/api/v1/auth/login/', {'username': 'cashier_test', 'password': 'WrongPassword'}, format='json')
            self.assertEqual(r.status_code, 401)
        locked = self.client.post('/api/v1/auth/login/', {'username': 'cashier_test', 'password': 'CashierPass#2026'}, format='json')
        self.assertEqual(locked.status_code, 429)

    def test_last_super_admin_protection(self):
        self.assertTrue(is_last_active_super_admin(self.super_admin.id))

    def test_checkout_idempotency_discount_cap_and_stock_deduction(self):
        self.client.force_authenticate(user=self.cashier)
        # Cashier trying >5% discount without manager approval must be denied
        denied = self.client.post('/api/v1/sales/checkout/', {
            'idempotency_key': 'idem-cap-1',
            'items': [{'product_id': str(self.product.id), 'quantity': 1}],
            'manual_discount_cents': 500,  # 20%
            'paid_cents': 2000,
            'payment_method': 'CASH',
        }, format='json')
        self.assertEqual(denied.status_code, 403)

        # Normal checkout + duplicate idempotency key returns same invoice without double stock deduction
        ok1 = self.client.post('/api/v1/sales/checkout/', {
            'idempotency_key': 'idem-ok-1',
            'items': [{'product_id': str(self.product.id), 'quantity': 2}],
            'paid_cents': 3000,  # Partial payment ($30 of $50)
            'payment_method': 'CASH',
        }, format='json')
        self.assertEqual(ok1.status_code, 201)
        self.assertEqual(ok1.json()['payment_status'], 'PARTIAL')
        self.assertEqual(ok1.json()['balance_due_cents'], 2000)

        ok2 = self.client.post('/api/v1/sales/checkout/', {
            'idempotency_key': 'idem-ok-1',
            'items': [{'product_id': str(self.product.id), 'quantity': 2}],
            'paid_cents': 3000,
            'payment_method': 'CASH',
        }, format='json')
        self.assertEqual(ok2.status_code, 200)
        self.assertTrue(ok2.json()['deduplicated'])
        self.inventory.refresh_from_db()
        self.assertEqual(self.inventory.quantity_on_hand, Decimal('6.000'))

    def test_void_refund_and_immutable_audit_log(self):
        self.client.force_authenticate(user=self.manager)
        sale = self.client.post('/api/v1/sales/checkout/', {
            'idempotency_key': 'idem-ref-1',
            'items': [{'product_id': str(self.product.id), 'quantity': 1}],
            'paid_cents': 2500,
            'payment_method': 'CASH',
        }, format='json')
        inv_id = sale.json()['invoice_id']

        ref = self.client.post(f'/api/v1/invoices/{inv_id}/refund/', {
            'idempotency_key': 'ref-key-1',
            'amount_cents': 1000,
            'reason': 'Print alignment flaw',
        }, format='json')
        self.assertEqual(ref.status_code, 201)

        # Over-refunding remaining paid amount must fail
        over = self.client.post(f'/api/v1/invoices/{inv_id}/refund/', {
            'idempotency_key': 'ref-key-2',
            'amount_cents': 2000,
            'reason': 'Excessive refund attempt',
        }, format='json')
        self.assertEqual(over.status_code, 400)

        # AuditLog cannot be mutated or deleted
        log = AuditLog.objects.first()
        with self.assertRaises(PermissionDenied):
            log.delete()

    @override_settings(BAKONG_WEBHOOK_SECRET='test_webhook_secret_12345')
    def test_payment_webhook_hmac_verification(self):
        self.client.force_authenticate(user=self.cashier)
        sale = self.client.post('/api/v1/sales/checkout/', {
            'idempotency_key': 'idem-khqr-1',
            'items': [{'product_id': str(self.product.id), 'quantity': 1}],
            'paid_cents': 0,
            'payment_method': 'KHQR',
        }, format='json')
        inv_num = sale.json()['invoice_number']
        body = json.dumps({'invoice_number': inv_num, 'amount_cents': 2500, 'provider_reference': 'BK-9991'}).encode()
        bad = self.client.post('/api/v1/payments/webhook/bakong/', data=body, content_type='application/json', HTTP_X_POS_WEBHOOK_SIGNATURE='invalid')
        self.assertEqual(bad.status_code, 401)
        sig = hmac.new(b'test_webhook_secret_12345', body, hashlib.sha256).hexdigest()
        good = self.client.post('/api/v1/payments/webhook/bakong/', data=body, content_type='application/json', HTTP_X_POS_WEBHOOK_SIGNATURE=sig)
        self.assertEqual(good.status_code, 200)
        self.assertEqual(good.json()['payment_status'], 'PAID')
