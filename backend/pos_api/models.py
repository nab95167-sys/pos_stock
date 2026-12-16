"""Database models for Cambodia Print & Frame Pro POS.

All USD values are stored in integer minor units (cents) and KHR in integer riel.
Critical integrity invariants are enforced via database constraints and append-only hooks.
"""
import uuid
from django.contrib.auth.models import AbstractUser
from django.core.exceptions import PermissionDenied, ValidationError
from django.db import models
from django.db.models import CheckConstraint, Q


class Branch(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    code = models.CharField(max_length=32, unique=True)
    name_en = models.CharField(max_length=120)
    name_kh = models.CharField(max_length=120, blank=True)
    address = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.code} - {self.name_en}"


class Permission(models.Model):
    code = models.CharField(max_length=64, unique=True)
    description = models.CharField(max_length=255, blank=True)

    def __str__(self):
        return self.code


class Role(models.Model):
    SUPER_ADMIN = 'SUPER_ADMIN'
    ADMIN = 'ADMIN'
    MANAGER = 'MANAGER'
    CASHIER = 'CASHIER'
    ACCOUNTANT = 'ACCOUNTANT'
    INVENTORY_STAFF = 'INVENTORY_STAFF'

    CHOICES = [
        (SUPER_ADMIN, 'Super Admin'),
        (ADMIN, 'Administrator'),
        (MANAGER, 'Store Manager'),
        (CASHIER, 'Cashier'),
        (ACCOUNTANT, 'Accountant'),
        (INVENTORY_STAFF, 'Inventory Staff'),
    ]

    code = models.CharField(max_length=32, unique=True, choices=CHOICES)
    name = models.CharField(max_length=80)
    max_discount_percent = models.PositiveSmallIntegerField(default=0)
    permissions = models.ManyToManyField(Permission, blank=True, related_name='roles')

    def __str__(self):
        return self.code


class User(AbstractUser):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    role = models.CharField(max_length=32, choices=Role.CHOICES, default=Role.CASHIER)
    role_obj = models.ForeignKey(Role, null=True, blank=True, on_delete=models.SET_NULL)
    branch = models.ForeignKey(Branch, null=True, blank=True, on_delete=models.PROTECT, related_name='users')
    failed_login_count = models.PositiveIntegerField(default=0)
    max_login_attempts = models.PositiveSmallIntegerField(default=5)
    lockout_seconds = models.PositiveIntegerField(default=120)
    locked_until = models.DateTimeField(null=True, blank=True)
    mfa_enabled = models.BooleanField(default=False)
    updated_at = models.DateTimeField(auto_now=True)


class Customer(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    branch = models.ForeignKey(Branch, on_delete=models.PROTECT, related_name='customers')
    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=40, blank=True, db_index=True)
    tier = models.CharField(max_length=24, default='REGULAR')
    loyalty_points = models.PositiveIntegerField(default=0)
    total_spent_cents = models.BigIntegerField(default=0)
    outstanding_balance_cents = models.BigIntegerField(default=0)
    total_orders = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            CheckConstraint(check=Q(outstanding_balance_cents__gte=0), name='customer_balance_non_negative'),
        ]


class Category(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name_en = models.CharField(max_length=120)
    name_kh = models.CharField(max_length=120, blank=True)
    icon = models.CharField(max_length=16, default='📁')
    sort_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)


class Material(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name_en = models.CharField(max_length=140)
    name_kh = models.CharField(max_length=140, blank=True)
    unit = models.CharField(max_length=24, default='pcs')
    cost_cents = models.BigIntegerField(default=0)
    low_stock_threshold = models.DecimalField(max_digits=12, decimal_places=3, default=5)
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)


class Product(models.Model):
    PRICING_FIXED = 'FIXED'
    PRICING_AREA = 'AREA_BASED'
    PRICING_CHOICES = [(PRICING_FIXED, 'Fixed'), (PRICING_AREA, 'Area Based')]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    sku = models.CharField(max_length=64, unique=True, null=True, blank=True)
    name_en = models.CharField(max_length=160)
    name_kh = models.CharField(max_length=160, blank=True)
    category = models.ForeignKey(Category, null=True, blank=True, on_delete=models.SET_NULL)
    pricing_type = models.CharField(max_length=16, choices=PRICING_CHOICES, default=PRICING_FIXED)
    price_cents = models.BigIntegerField(default=0)
    linked_material = models.ForeignKey(Material, null=True, blank=True, on_delete=models.SET_NULL)
    stock_deduction_qty = models.DecimalField(max_digits=10, decimal_places=3, default=1)
    track_stock = models.BooleanField(default=True)
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            CheckConstraint(check=Q(price_cents__gte=0), name='product_price_non_negative'),
        ]


class Inventory(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    branch = models.ForeignKey(Branch, on_delete=models.PROTECT, related_name='inventory_items')
    material = models.ForeignKey(Material, on_delete=models.PROTECT, related_name='branch_stocks')
    quantity_on_hand = models.DecimalField(max_digits=14, decimal_places=3, default=0)
    version = models.PositiveIntegerField(default=1)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = [('branch', 'material')]
        constraints = [
            CheckConstraint(check=Q(quantity_on_hand__gte=0), name='inventory_quantity_non_negative'),
        ]


class StockMovement(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    branch = models.ForeignKey(Branch, on_delete=models.PROTECT)
    material = models.ForeignKey(Material, on_delete=models.PROTECT)
    movement_type = models.CharField(max_length=32)  # SALE_DEDUCTION, STOCK_IN, VOID_RESTORE, ADJUSTMENT
    quantity_before = models.DecimalField(max_digits=14, decimal_places=3)
    quantity_changed = models.DecimalField(max_digits=14, decimal_places=3)
    quantity_after = models.DecimalField(max_digits=14, decimal_places=3)
    reference_id = models.CharField(max_length=128, blank=True, db_index=True)
    reason = models.CharField(max_length=300)
    actor = models.ForeignKey(User, on_delete=models.PROTECT)
    created_at = models.DateTimeField(auto_now_add=True)


class Discount(models.Model):
    TYPE_PERCENT = 'PERCENT'
    TYPE_FIXED = 'USD'
    code = models.CharField(max_length=40, unique=True)
    discount_type = models.CharField(max_length=16, choices=[(TYPE_PERCENT, 'Percent'), (TYPE_FIXED, 'Fixed USD')])
    value = models.DecimalField(max_digits=10, decimal_places=2)
    min_order_cents = models.BigIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    description = models.CharField(max_length=180, blank=True)


class Shift(models.Model):
    STATUS_OPEN = 'OPEN'
    STATUS_CLOSED = 'CLOSED'
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    branch = models.ForeignKey(Branch, on_delete=models.PROTECT)
    cashier = models.ForeignKey(User, on_delete=models.PROTECT)
    z_report_number = models.CharField(max_length=64, blank=True)
    status = models.CharField(max_length=16, default=STATUS_OPEN)
    opening_float_cents = models.BigIntegerField(default=0)
    cash_sales_cents = models.BigIntegerField(default=0)
    cash_in_cents = models.BigIntegerField(default=0)
    cash_out_cents = models.BigIntegerField(default=0)
    expected_cash_cents = models.BigIntegerField(default=0)
    actual_cash_cents = models.BigIntegerField(null=True, blank=True)
    discrepancy_cents = models.BigIntegerField(null=True, blank=True)
    opened_at = models.DateTimeField(auto_now_add=True)
    closed_at = models.DateTimeField(null=True, blank=True)


class Invoice(models.Model):
    STATUS_COMPLETED = 'COMPLETED'
    STATUS_CANCELLED = 'CANCELLED'
    PAY_UNPAID = 'UNPAID'
    PAY_PARTIAL = 'PARTIAL'
    PAY_PAID = 'PAID'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    invoice_number = models.CharField(max_length=64, unique=True)
    idempotency_key = models.CharField(max_length=128, unique=True)
    branch = models.ForeignKey(Branch, on_delete=models.PROTECT)
    customer = models.ForeignKey(Customer, null=True, blank=True, on_delete=models.PROTECT)
    customer_name = models.CharField(max_length=120, default='Walk-in Customer')
    cashier = models.ForeignKey(User, on_delete=models.PROTECT, related_name='cashier_invoices')
    shift = models.ForeignKey(Shift, null=True, blank=True, on_delete=models.PROTECT)
    exchange_rate_snapshot = models.PositiveIntegerField(default=4100)
    subtotal_cents = models.BigIntegerField()
    discount_cents = models.BigIntegerField(default=0)
    tax_cents = models.BigIntegerField(default=0)
    grand_total_cents = models.BigIntegerField()
    grand_total_khr = models.BigIntegerField()
    paid_cents = models.BigIntegerField(default=0)
    refunded_cents = models.BigIntegerField(default=0)
    balance_due_cents = models.BigIntegerField(default=0)
    payment_method = models.CharField(max_length=32, default='CASH')
    payment_status = models.CharField(max_length=16, default=PAY_UNPAID)
    status = models.CharField(max_length=16, default=STATUS_COMPLETED)
    stock_restored = models.BooleanField(default=False)
    approved_by = models.ForeignKey(User, null=True, blank=True, on_delete=models.PROTECT, related_name='approved_invoices')
    notes = models.TextField(blank=True)
    version = models.PositiveIntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            CheckConstraint(check=Q(grand_total_cents__gte=0), name='invoice_grand_total_non_negative'),
            CheckConstraint(check=Q(balance_due_cents__gte=0), name='invoice_balance_non_negative'),
            CheckConstraint(check=Q(refunded_cents__lte=models.F('paid_cents')), name='invoice_refund_le_paid'),
        ]

    def delete(self, *args, **kwargs):
        raise PermissionDenied('Completed invoices are immutable financial records and cannot be deleted.')


class InvoiceItem(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    invoice = models.ForeignKey(Invoice, on_delete=models.PROTECT, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.PROTECT)
    product_name = models.CharField(max_length=160)
    pricing_type = models.CharField(max_length=16, default='FIXED')
    width_meters = models.DecimalField(max_digits=8, decimal_places=3, null=True, blank=True)
    height_meters = models.DecimalField(max_digits=8, decimal_places=3, null=True, blank=True)
    quantity = models.PositiveIntegerField(default=1)
    unit_price_cents = models.BigIntegerField()
    line_total_cents = models.BigIntegerField()


class Payment(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    idempotency_key = models.CharField(max_length=128, unique=True)
    invoice = models.ForeignKey(Invoice, on_delete=models.PROTECT, related_name='payments')
    amount_cents = models.BigIntegerField()
    amount_khr = models.BigIntegerField()
    exchange_rate_snapshot = models.PositiveIntegerField(default=4100)
    payment_method = models.CharField(max_length=32, default='CASH')
    provider_reference = models.CharField(max_length=128, blank=True)
    verified_by_gateway = models.BooleanField(default=False)
    actor = models.ForeignKey(User, on_delete=models.PROTECT)
    notes = models.CharField(max_length=300, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)


class Refund(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    idempotency_key = models.CharField(max_length=128, unique=True)
    original_invoice = models.ForeignKey(Invoice, on_delete=models.PROTECT, related_name='refunds')
    amount_cents = models.BigIntegerField()
    amount_khr = models.BigIntegerField()
    exchange_rate_snapshot = models.PositiveIntegerField(default=4100)
    payment_method = models.CharField(max_length=32, default='CASH')
    reason = models.CharField(max_length=300)
    processed_by = models.ForeignKey(User, on_delete=models.PROTECT, related_name='processed_refunds')
    approved_by = models.ForeignKey(User, null=True, blank=True, on_delete=models.PROTECT, related_name='approved_refunds')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            CheckConstraint(check=Q(amount_cents__gt=0), name='refund_amount_positive'),
        ]


class AuditLog(models.Model):
    """Append-only tamper-resistant audit table. Updates and deletes are blocked at model level."""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    branch = models.ForeignKey(Branch, null=True, blank=True, on_delete=models.PROTECT)
    staff = models.ForeignKey(User, null=True, blank=True, on_delete=models.PROTECT, related_name='audit_events')
    staff_role = models.CharField(max_length=32, default='UNKNOWN')
    action = models.CharField(max_length=64, db_index=True)
    entity_type = models.CharField(max_length=64, default='SYSTEM')
    entity_id = models.CharField(max_length=128, blank=True)
    previous_values = models.JSONField(null=True, blank=True)
    updated_values = models.JSONField(null=True, blank=True)
    approved_by = models.ForeignKey(User, null=True, blank=True, on_delete=models.PROTECT, related_name='approved_audits')
    reason = models.CharField(max_length=500, blank=True)
    result = models.CharField(max_length=16, default='SUCCESS')

    def save(self, *args, **kwargs):
        if self._state.adding is False:
            raise PermissionDenied('AuditLog entries are immutable and cannot be modified.')
        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        raise PermissionDenied('AuditLog entries cannot be deleted.')


class AppSetting(models.Model):
    branch = models.ForeignKey(Branch, null=True, blank=True, on_delete=models.PROTECT)
    key = models.CharField(max_length=80)
    value = models.JSONField(default=dict)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = [('branch', 'key')]


class SyncOperation(models.Model):
    STATUS_PENDING = 'PENDING'
    STATUS_SYNCED = 'SYNCED'
    STATUS_FAILED = 'FAILED'
    STATUS_CONFLICT = 'CONFLICT'

    operation_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    idempotency_key = models.CharField(max_length=128, unique=True)
    branch = models.ForeignKey(Branch, on_delete=models.PROTECT)
    actor = models.ForeignKey(User, on_delete=models.PROTECT)
    operation_type = models.CharField(max_length=64)
    entity_id = models.CharField(max_length=128)
    base_version = models.PositiveIntegerField(null=True, blank=True)
    payload = models.JSONField(default=dict)
    status = models.CharField(max_length=16, default=STATUS_PENDING)
    error_message = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    processed_at = models.DateTimeField(null=True, blank=True)
