"""Centralized deny-by-default RBAC permissions & Separation of Duties for Django DRF."""
from rest_framework.permissions import BasePermission
from .models import Role, User

ROLE_PERMISSIONS = {
    Role.SUPER_ADMIN: {'*'},
    Role.ADMIN: {
        'POS_SELL', 'DISCOUNT_SMALL', 'DISCOUNT_RESTRICTED',
        'PRODUCT_CREATE_EDIT', 'PRODUCT_ARCHIVE', 'PRODUCT_CHANGE_PRICE',
        'INVENTORY_ADJUST', 'VOID_INVOICE', 'REFUND_INVOICE',
        'RECORD_DELETE_ARCHIVE', 'MANAGE_USERS', 'CHANGE_SETTINGS',
        'EXPORT_REPORTS', 'BACKUP_RESTORE', 'AUDIT_VIEW', 'SHIFT_MANAGE',
    },
    Role.MANAGER: {
        'POS_SELL', 'DISCOUNT_SMALL', 'DISCOUNT_RESTRICTED',
        'INVENTORY_ADJUST', 'VOID_INVOICE', 'REFUND_INVOICE',
        'EXPORT_REPORTS', 'AUDIT_VIEW', 'SHIFT_MANAGE',
    },
    Role.CASHIER: {
        'POS_SELL', 'DISCOUNT_SMALL', 'SHIFT_MANAGE',
    },
    Role.ACCOUNTANT: {
        'EXPORT_REPORTS', 'AUDIT_VIEW',
    },
    Role.INVENTORY_STAFF: {
        'INVENTORY_ADJUST',
    },
}

ROLE_DISCOUNT_CAPS = {
    Role.SUPER_ADMIN: 100,
    Role.ADMIN: 100,
    Role.MANAGER: 20,
    Role.CASHIER: 5,
    Role.ACCOUNTANT: 0,
    Role.INVENTORY_STAFF: 0,
}


def user_has_permission(user: User, perm_code: str) -> bool:
    if not user or not user.is_authenticated or not user.is_active:
        return False
    if user.role == Role.SUPER_ADMIN:
        return True
    if perm_code == 'FACTORY_RESET':
        return False
    return perm_code in ROLE_PERMISSIONS.get(user.role, set())


def can_approve_sensitive_action(approver: User, actor: User | None = None, action: str = 'GENERAL') -> bool:
    if not approver or not approver.is_active:
        return False
    allowed = {Role.SUPER_ADMIN, Role.ADMIN} if action in ('BACKUP_RESTORE', 'FACTORY_RESET') else {
        Role.SUPER_ADMIN, Role.ADMIN, Role.MANAGER
    }
    if approver.role not in allowed:
        return False
    if actor and approver.id == actor.id and actor.role not in (Role.SUPER_ADMIN, Role.ADMIN):
        return False
    return True


def is_last_active_super_admin(target_user_id) -> bool:
    active_sa = list(User.objects.filter(role=Role.SUPER_ADMIN, is_active=True).values_list('id', flat=True))
    return len(active_sa) <= 1 and target_user_id in active_sa


def require_pos_permission(perm_code: str):
    """Factory returning a deny-by-default DRF permission class for a specific permission code."""
    class _HasPOSPermission(BasePermission):
        def has_permission(self, request, view):
            return user_has_permission(request.user, perm_code)

    _HasPOSPermission.__name__ = f"HasPOSPermission_{perm_code}"
    return _HasPOSPermission
