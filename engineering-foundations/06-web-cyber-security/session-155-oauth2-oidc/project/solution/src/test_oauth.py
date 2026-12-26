import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from oauth_lab import *

@pytest.fixture
def server():
    s = AuthorizationServer()
    s.register_client("app1", "secret123", "https://app.com/callback",
                      grant_types=["authorization_code"],
                      scopes=["openid", "profile"])
    return s

def test_authorize_flow(server):
    result = server.authorize("app1", "https://app.com/callback", state="xyz123")
    assert "code" in result
    assert "state=xyz123" in result["redirect"]
    code = result["code"]
    token_result = server.token(
        grant_type="authorization_code",
        code=code,
        client_id="app1",
        client_secret="secret123",
        redirect_uri="https://app.com/callback",
    )
    assert "access_token" in token_result
    assert "refresh_token" in token_result

def test_invalid_client(server):
    result = server.authorize("unknown", "https://app.com/callback")
    assert result["error"] == "invalid_client"

def test_invalid_redirect(server):
    result = server.authorize("app1", "https://evil.com/callback")
    assert result["error"] == "invalid_redirect_uri"

def test_token_wrong_secret(server):
    auth = server.authorize("app1", "https://app.com/callback")
    code = auth["code"]
    result = server.token(
        grant_type="authorization_code",
        code=code,
        client_id="app1",
        client_secret="wrong",
        redirect_uri="https://app.com/callback",
    )
    assert result["error"] == "invalid_client"

def test_token_expired_code(server):
    auth = server.authorize("app1", "https://app.com/callback")
    code = auth["code"]
    server.auth_codes[code]["expires"] = time.time() - 1
    result = server.token(
        grant_type="authorization_code",
        code=code,
        client_id="app1",
        client_secret="secret123",
        redirect_uri="https://app.com/callback",
    )
    assert result["error"] == "invalid_grant"

def test_refresh_token(server):
    auth = server.authorize("app1", "https://app.com/callback")
    tokens = server.token(
        grant_type="authorization_code",
        code=auth["code"],
        client_id="app1",
        client_secret="secret123",
        redirect_uri="https://app.com/callback",
    )
    refresh = tokens["refresh_token"]
    result = server.refresh(refresh, "app1", "secret123")
    assert "access_token" in result

def test_validate_token(server):
    auth = server.authorize("app1", "https://app.com/callback")
    tokens = server.token(
        grant_type="authorization_code",
        code=auth["code"],
        client_id="app1",
        client_secret="secret123",
        redirect_uri="https://app.com/callback",
    )
    token_data = server.validate_token(tokens["access_token"])
    assert token_data is not None
    assert token_data["client_id"] == "app1"

def test_oidc_id_token():
    oidc = OIDCProvider()
    oidc.register_client("app1", "secret", "https://app.com/cb")
    oidc.add_user("user1", "user@test.com", "Test User")
    id_token = oidc.create_id_token("user1", "app1", nonce="n123")
    assert id_token.count(".") == 2  # JWT format

def test_detect_oauth_issues():
    vuln_code = "response_type=token&client_id=app1"
    issues = detect_oauth_issues(vuln_code)
    assert len(issues) >= 1
