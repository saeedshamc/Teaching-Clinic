import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
from auth import *

SECRET = "test-secret-key"

def test_jwt_sign_verify():
    token = jwt_sign({"sub": "u1", "exp": time.time() + 3600}, SECRET)
    payload = jwt_verify(token, SECRET)
    assert payload["sub"] == "u1"

def test_jwt_wrong_secret():
    token = jwt_sign({"sub": "u1"}, SECRET)
    assert jwt_verify(token, "wrong-secret") is None

def test_jwt_expired():
    token = jwt_sign({"sub": "u1", "exp": time.time() - 100}, SECRET)
    assert jwt_verify(token, SECRET) is None

def test_api_keys():
    mgr = APIKeyManager()
    ak = mgr.create("mobile-app", ["patients:read", "appointments:write"])
    assert mgr.verify(ak.key) is not None
    assert mgr.has_scope(ak.key, "patients:read")
    assert not mgr.has_scope(ak.key, "patients:write")
    mgr.revoke(ak.key)
    assert mgr.verify(ak.key) is None

def test_rbac():
    assert has_permission(Role.ADMIN, "patients", "delete")
    assert has_permission(Role.DOCTOR, "patients", "read")
    assert has_permission(Role.DOCTOR, "patients", "write")
    assert not has_permission(Role.NURSE, "patients", "write")
    assert has_permission(Role.PATIENT, "appointments", "read", is_self=True)
    assert not has_permission(Role.PATIENT, "appointments", "read", is_self=False)

def test_middleware():
    auth = AuthMiddleware(SECRET)
    token = auth.create_token("u1", "doctor")
    ctx = auth.authenticate(f"Bearer {token}", None)
    assert ctx["user_id"] == "u1" and ctx["role"] == "doctor"
    assert auth.authorize(ctx, "patients", "read")
    assert auth.authorize(ctx, "patients", "write")
    # patient can only access self
    token2 = auth.create_token("p1", "patient")
    ctx2 = auth.authenticate(f"Bearer {token2}", None)
    assert auth.authorize(ctx2, "appointments", "read", is_self=True)
    assert not auth.authorize(ctx2, "appointments", "read", is_self=False)
