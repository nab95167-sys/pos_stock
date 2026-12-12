from django.urls import path
from .views import (
    AuditLogListView, CheckoutView, HealthCheckView, LoginView, LogoutView,
    PaymentWebhookView, RefundInvoiceView, SyncPushView, VoidInvoiceView
)

urlpatterns = [
    path('health/', HealthCheckView.as_view(), name='health'),
    path('auth/login/', LoginView.as_view(), name='auth-login'),
    path('auth/logout/', LogoutView.as_view(), name='auth-logout'),
    path('sales/checkout/', CheckoutView.as_view(), name='sales-checkout'),
    path('invoices/<uuid:invoice_id>/void/', VoidInvoiceView.as_view(), name='invoice-void'),
    path('invoices/<uuid:invoice_id>/refund/', RefundInvoiceView.as_view(), name='invoice-refund'),
    path('payments/webhook/bakong/', PaymentWebhookView.as_view(), name='payment-webhook'),
    path('sync/push/', SyncPushView.as_view(), name='sync-push'),
    path('audit-logs/', AuditLogListView.as_view(), name='audit-logs'),
]
