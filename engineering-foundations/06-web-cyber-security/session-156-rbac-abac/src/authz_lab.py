"""RBAC and ABAC authorization models."""
from dataclasses import dataclass, field
from enum import Enum
from typing import Any

class Role(Enum):
    ADMIN = "admin"
    DOCTOR = "doctor"
    NURSE = "nurse"
    PATIENT = "patient"
    RECEPTIONIST = "receptionist"
    GUEST = "guest"

# RBAC: Role → Permissions
RBAC_PERMISSIONS = {
    Role.ADMIN: {"*"},
    Role.DOCTOR: {
        "patients:read", "patients:write", "patients:delete",
        "appointments:read", "appointments:write",
        "records:read", "records:write",
        "prescriptions:read", "prescriptions:write",
        "reports:read",
    },
    Role.NURSE: {
        "patients:read",
        "appointments:read", "appointments:write",
        "records:read",
        "vitals:write",
    },
    Role.PATIENT: {
        "patients:read:self",
        "appointments:read:self", "appointments:write:self",
        "records:read:self",
        "prescriptions:read:self",
    },
    Role.RECEPTIONIST: {
        "patients:read", "patients:write:basic",
        "appointments:read", "appointments:write",
        "billing:read", "billing:write",
    },
    Role.GUEST: {
        "public:read",
    },
}

@dataclass
class User:
    id: int
    role: Role
    department: str = ""
    clearance_level: int = 0
    is_active: bool = True

    def has_permission(self, permission: str) -> bool:
        perms = RBAC_PERMISSIONS.get(self.role, set())
        return "*" in perms or permission in perms

# ---------- RBAC Engine ----------

class RBACEngine:
    """Role-Based Access Control."""

    def __init__(self):
        self.role_permissions = RBAC_PERMISSIONS
        self.user_roles = {}  # user_id -> set of roles

    def assign_role(self, user_id: int, role: Role):
        if user_id not in self.user_roles:
            self.user_roles[user_id] = set()
        self.user_roles[user_id].add(role)

    def remove_role(self, user_id: int, role: Role):
        if user_id in self.user_roles:
            self.user_roles[user_id].discard(role)

    def get_permissions(self, user_id: int) -> set:
        """Get all permissions for user (union of all roles)."""
        perms = set()
        for role in self.user_roles.get(user_id, set()):
            perms.update(self.role_permissions.get(role, set()))
        return perms

    def check(self, user_id: int, permission: str) -> bool:
        perms = self.get_permissions(user_id)
        return "*" in perms or permission in perms

# ---------- ABAC Engine ----------

@dataclass
class Resource:
    id: str
    type: str
    owner_id: int = None
    department: str = ""
    sensitivity: str = "public"  # public, internal, confidential, restricted
    created_at: float = 0

@dataclass
class Action:
    name: str
    resource_type: str
    required_clearance: int = 0

class ABACEngine:
    """Attribute-Based Access Control."""

    def __init__(self):
        self.policies = []

    def add_policy(self, name: str, conditions: dict, effect: str = "allow"):
        """Add ABAC policy.
        conditions: dict of attribute -> expected value or callable
        effect: 'allow' or 'deny'
        """
        self.policies.append({
            "name": name,
            "conditions": conditions,
            "effect": effect,
        })

    def evaluate(self, user: User, action: Action, resource: Resource) -> bool:
        """Evaluate ABAC policies for user+action+resource."""
        # Check deny policies first
        for policy in self.policies:
            if policy["effect"] == "deny" and self._match(policy["conditions"], user, action, resource):
                return False

        # Check allow policies
        for policy in self.policies:
            if policy["effect"] == "allow" and self._match(policy["conditions"], user, action, resource):
                return True

        # Default deny
        return False

    def _match(self, conditions: dict, user: User, action: Action, resource: Resource) -> bool:
        """Check if all conditions match."""
        attrs = {
            "user.role": user.role.value,
            "user.department": user.department,
            "user.clearance": user.clearance_level,
            "user.active": user.is_active,
            "action.name": action.name,
            "action.resource_type": action.resource_type,
            "resource.type": resource.type,
            "resource.owner": resource.owner_id,
            "resource.department": resource.department,
            "resource.sensitivity": resource.sensitivity,
        }

        for key, expected in conditions.items():
            actual = attrs.get(key)
            if callable(expected):
                if not expected(actual):
                    return False
            elif actual != expected:
                return False
        return True

# ---------- Hybrid RBAC+ABAC ----------

class HybridAuthZ:
    """Combine RBAC (roles) with ABAC (attributes)."""

    def __init__(self):
        self.rbac = RBACEngine()
        self.abac = ABACEngine()

    def check(self, user: User, permission: str,
              resource: Resource = None, action: str = "read") -> bool:
        """Check access: RBAC first, then ABAC refinement."""
        # RBAC check
        user_id = user.id
        if not self.rbac.check(user_id, permission):
            return False

        # ABAC refinement (if resource provided)
        if resource:
            act = Action(name=action, resource_type=resource.type)
            return self.abac.evaluate(user, act, resource)

        return True

def detect_authz_issues(code: str) -> list[str]:
    """Detect authorization issues in code."""
    issues = []
    code_lower = code.lower()
    if "role" in code_lower and "check" not in code_lower:
        issues.append("Role defined but not checked")
    if "permission" in code_lower and "verify" not in code_lower:
        issues.append("Permission defined but not verified")
    if "admin" in code_lower and "auth" not in code_lower:
        issues.append("Admin access without auth check")
    if "owner" in code_lower and "user.id" not in code_lower:
        issues.append("Ownership not verified against current user")
    if ("objects.get" in code_lower or ".get(id=" in code_lower) and "user" not in code_lower:
        issues.append("Direct object access without ownership check (IDOR risk)")
    if "request.args.get" in code_lower or "request.GET" in code:
        issues.append("User input used for object lookup — verify authorization")
    return issues
