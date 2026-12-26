"""Access control patterns — RBAC + object-level authorization."""
from dataclasses import dataclass
from enum import Enum
from functools import wraps

class Role(Enum):
    ADMIN = "admin"
    DOCTOR = "doctor"
    NURSE = "nurse"
    PATIENT = "patient"
    GUEST = "guest"

ROLE_PERMISSIONS = {
    Role.ADMIN: {"*"},  # all permissions
    Role.DOCTOR: {"patients:read", "patients:write", "appointments:read", "appointments:write", "records:read", "records:write"},
    Role.NURSE: {"patients:read", "appointments:read", "appointments:write"},
    Role.PATIENT: {"patients:read:self", "appointments:read:self", "appointments:write:self"},
    Role.GUEST: {"public:read"},
}

class PermissionDenied(Exception):
    pass

@dataclass
class User:
    id: int
    role: Role
    name: str = ""

    def can(self, permission: str) -> bool:
        perms = ROLE_PERMISSIONS[self.role]
        return "*" in perms or permission in perms

class AccessController:
    """Centralized access control."""

    def __init__(self):
        self.users = {}
        self.objects = {}  # object_id -> {"owner": user_id, "type": str}

    def register_object(self, obj_id: str, owner_id: int, obj_type: str = "generic"):
        self.objects[obj_id] = {"owner": owner_id, "type": obj_type}

    def check_permission(self, user: User, permission: str) -> bool:
        return user.can(permission)

    def check_object_access(self, user: User, obj_id: str, action: str = "read") -> bool:
        """Object-level access check — owner or admin or specific permission."""
        obj = self.objects.get(obj_id)
        if not obj:
            return False
        # Admin can do anything
        if user.role == Role.ADMIN:
            return True
        # Owner can access own objects
        if obj["owner"] == user.id:
            return True
        # Check type-specific permission
        perm_map = {
            "read": f"{obj['type']}:read",
            "write": f"{obj['type']}:write",
            "delete": f"{obj['type']}:delete",
        }
        return user.can(perm_map.get(action, f"{obj['type']}:{action}"))

    def require(self, user: User, permission: str):
        """Raise if no permission."""
        if not self.check_permission(user, permission):
            raise PermissionDenied(f"User {user.id} lacks permission: {permission}")

    def require_object(self, user: User, obj_id: str, action: str = "read"):
        """Raise if no object access."""
        if not self.check_object_access(user, obj_id, action):
            raise PermissionDenied(f"User {user.id} cannot {action} object {obj_id}")

# ---------- Decorators ----------

def require_permission(permission: str):
    """Decorator: require permission for view function."""
    def decorator(func):
        @wraps(func)
        def wrapper(user: User, *args, **kwargs):
            if not user.can(permission):
                raise PermissionDenied(f"Requires {permission}")
            return func(user, *args, **kwargs)
        return wrapper
    return decorator

def require_object_access(obj_id_param: str = "obj_id", action: str = "read"):
    """Decorator: require object-level access."""
    def decorator(func):
        @wraps(func)
        def wrapper(user: User, controller: AccessController, *args, **kwargs):
            obj_id = kwargs.get(obj_id_param) or (args[0] if args else None)
            controller.require_object(user, obj_id, action)
            return func(user, controller, *args, **kwargs)
        return wrapper
    return decorator

# ---------- Insecure design patterns ----------

def detect_insecure_patterns(code: str) -> list[str]:
    """Detect common insecure design patterns."""
    issues = []
    code_lower = code.lower()
    patterns = {
        "client-side auth": ["if (user.isadmin)", "localstorage.getitem('role')", "client-side permission"],
        "no rate limit": ["no rate limit", "no throttle", "unlimited requests", "no captcha"],
        "no audit log": ["no logging", "no audit trail"],
        "predictable ids": ["id = count + 1", "sequential id", "auto-increment exposed"],
        "no password policy": ["no password requirements", "any password"],
        "implicit trust": ["trust the client", "client says it's admin"],
    }
    for issue, pats in patterns.items():
        for p in pats:
            if p in code_lower:
                issues.append(issue)
                break
    return issues
