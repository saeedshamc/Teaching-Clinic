import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from csrf_lab import *

def test_csrf_token_generate_validate():
    secret = b"test-secret-key-32bytes-long!!!"
    gen = CSRFToken(secret)
    token = gen.generate("session-123")
    assert token is not None
    assert gen.validate(token, "session-123")
    assert not gen.validate(token, "session-456")  # wrong session
    assert not gen.validate(token + "x", "session-123")  # tampered

def test_csrf_token_expiry():
    secret = b"test-secret-key-32bytes-long!!!"
    gen = CSRFToken(secret)
    token = gen.generate("session-123")
    # Token should be valid now
    assert gen.validate(token, "session-123", max_age=3600)
    # With very short max_age, should fail after time passes
    time.sleep(0.1)
    assert not gen.validate(token, "session-123", max_age=0.05)

def test_csrf_middleware_safe_methods():
    mw = CSRFMiddleware(b"secret")
    assert mw.is_safe_method("GET")
    assert mw.is_safe_method("HEAD")
    assert not mw.is_safe_method("POST")
    assert not mw.is_safe_method("DELETE")

def test_csrf_middleware_check():
    mw = CSRFMiddleware(b"secret-key-for-testing-123456")
    # Safe method passes
    ok, reason = mw.check_request("GET", "sess1")
    assert ok and reason == "safe_method"
    # POST without token fails
    ok, reason = mw.check_request("POST", "sess1")
    assert not ok
    # POST with valid token passes
    token = mw.token_gen.generate("sess1")
    ok, reason = mw.check_request("POST", "sess1", csrf_token=token)
    assert ok and reason == "valid_token"

def test_csrf_origin_check():
    mw = CSRFMiddleware(b"secret")
    # POST with valid origin
    ok, reason = mw.check_request(
        "POST", "sess1", origin="https://app.example.com",
        allowed_origins=["app.example.com"]
    )
    assert ok and reason == "valid_origin"
    # POST with invalid origin
    ok, reason = mw.check_request(
        "POST", "sess1", origin="https://evil.com",
        allowed_origins=["app.example.com"]
    )
    assert not ok

def test_double_submit_cookie():
    dsc = DoubleSubmitCookie()
    token = dsc.set_cookie("sess1")
    assert dsc.validate("sess1", token, token)
    assert not dsc.validate("sess1", token, "wrong")
    assert not dsc.validate("sess2", token, token)

def test_csrf_form_generation():
    form = generate_csrf_form("tok123", "/submit")
    assert 'name="csrf_token"' in form
    assert 'value="tok123"' in form
    meta = generate_csrf_meta_tag("tok123")
    assert 'csrf-token' in meta

def test_analyze_csrf_protection():
    vuln_code = "def delete_user(): request.post()"
    safe_code = "def delete_user(): csrf_token = request.headers.get('X-CSRF-Token')"
    assert len(analyze_csrf_protection(vuln_code)) > 0
    assert len(analyze_csrf_protection(safe_code)) == 0
