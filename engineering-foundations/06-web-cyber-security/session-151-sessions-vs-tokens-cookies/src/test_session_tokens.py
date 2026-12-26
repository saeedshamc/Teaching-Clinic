import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from session_tokens import *

def test_session_store():
    store = SessionStore()
    sid = store.create({"user_id": 1, "role": "admin"})
    data = store.get(sid)
    assert data["user_id"] == 1
    assert data["role"] == "admin"
    store.destroy(sid)
    assert store.get(sid) is None

def test_session_expiry():
    store = SessionStore()
    sid = store.create({"user_id": 1}, ttl=0.1)
    time.sleep(0.2)
    assert store.get(sid) is None

def test_session_destroy_all_for_user():
    store = SessionStore()
    s1 = store.create({"user_id": 1})
    s2 = store.create({"user_id": 1})
    s3 = store.create({"user_id": 2})
    count = store.destroy_all_for_user(1)
    assert count == 2
    assert store.get(s1) is None
    assert store.get(s3) is not None

def test_token_create_verify():
    tm = TokenManager(b"secret-key-32bytes-long-test")
    token = tm.create_token({"user_id": 1, "role": "admin"}, ttl=3600)
    payload = tm.verify_token(token)
    assert payload["user_id"] == 1
    assert payload["role"] == "admin"
    assert payload["exp"] > time.time()

def test_token_invalid_signature():
    tm = TokenManager(b"secret-key-32bytes-long-test")
    token = tm.create_token({"user_id": 1})
    parts = token.split(".")
    tampered = f"{parts[0]}.{parts[1]}.wrong-signature"
    assert tm.verify_token(tampered) is None

def test_token_expired():
    tm = TokenManager(b"secret")
    token = tm.create_token({"user_id": 1}, ttl=-1)
    assert tm.verify_token(token) is None

def test_cookie_config():
    config = CookieConfig(
        name="session",
        http_only=True,
        secure=True,
        same_site="Strict",
        max_age=3600,
    )
    cm = CookieManager(config)
    header = cm.set_cookie_header("abc123")
    assert "session=abc123" in header
    assert "HttpOnly" in header
    assert "Secure" in header
    assert "SameSite=Strict" in header
    assert "Max-Age=3600" in header

def test_cookie_parse():
    cm = CookieManager(CookieConfig(name="session"))
    cookies = cm.parse_cookie_header("session=abc; theme=dark; lang=en")
    assert cookies["session"] == "abc"
    assert cookies["theme"] == "dark"

def test_auth_comparison():
    comp = AuthComparison.compare()
    assert "session_cookie" in comp
    assert "jwt_token" in comp
    assert "opaque_token" in comp
    assert comp["session_cookie"]["revocation"] == "instant (delete session)"

def test_detect_auth_issues():
    vuln_code = '''
    localStorage.setItem('token', jwt);
    document.cookie = 'session=' + sid;
    '''
    issues = detect_auth_issues(vuln_code)
    assert len(issues) >= 1
    assert any("localStorage" in i for i in issues)
