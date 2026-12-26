import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from access_control import *

@pytest.fixture
def ac():
    return AccessController()

@pytest.fixture
def users():
    return {
        "admin": User(1, Role.ADMIN, "Admin"),
        "doctor": User(2, Role.DOCTOR, "Dr. Smith"),
        "patient": User(3, Role.PATIENT, "John"),
        "guest": User(4, Role.GUEST, "Guest"),
    }

def test_role_permissions(users):
    assert users["admin"].can("anything")
    assert users["doctor"].can("patients:read")
    assert users["doctor"].can("patients:write")
    assert not users["doctor"].can("admin:access")
    assert users["patient"].can("patients:read:self")
    assert not users["patient"].can("patients:read")
    assert users["guest"].can("public:read")
    assert not users["guest"].can("patients:read")

def test_object_access_owner(ac, users):
    ac.register_object("record-1", owner_id=3, obj_type="patients")
    # Patient owns record-1
    assert ac.check_object_access(users["patient"], "record-1", "read")
    assert ac.check_object_access(users["patient"], "record-1", "write")
    # Doctor can read (has patients:read)
    assert ac.check_object_access(users["doctor"], "record-1", "read")
    # Guest cannot
    assert not ac.check_object_access(users["guest"], "record-1", "read")

def test_object_access_admin(ac, users):
    ac.register_object("record-2", owner_id=3, obj_type="patient")
    assert ac.check_object_access(users["admin"], "record-2", "delete")

def test_require_raises(ac, users):
    ac.require(users["patient"], "patients:read:self")
    with pytest.raises(PermissionDenied):
        ac.require(users["patient"], "patients:write")

def test_require_object_raises(ac, users):
    ac.register_object("rec-3", owner_id=3)
    ac.require_object(users["patient"], "rec-3", "read")
    with pytest.raises(PermissionDenied):
        ac.require_object(users["guest"], "rec-3", "read")

def test_decorator_permission(users):
    @require_permission("patients:write")
    def update_patient(user):
        return "updated"

    assert update_patient(users["doctor"]) == "updated"
    with pytest.raises(PermissionDenied):
        update_patient(users["patient"])

def test_insecure_patterns():
    code = """
    if (user.isAdmin) { showAdminPanel(); }
    const role = localStorage.getItem('role');
    // no rate limiting on login
    """
    issues = detect_insecure_patterns(code)
    assert "client-side auth" in issues
    assert "no rate limit" in issues
