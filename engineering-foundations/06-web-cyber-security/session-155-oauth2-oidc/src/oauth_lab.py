"""OAuth 2.0 & OIDC implementation lab."""
import json, hmac, hashlib, base64, time, secrets
from urllib.parse import urlencode, urlparse, parse_qs
from dataclasses import dataclass

class OAuthGrantType:
    AUTHORIZATION_CODE = "authorization_code"
    IMPLICIT = "implicit"  # DEPRECATED — insecure
    PASSWORD = "password"  # DEPRECATED — insecure
    CLIENT_CREDENTIALS = "client_credentials"
    REFRESH_TOKEN = "refresh_token"

@dataclass
class OAuthClient:
    client_id: str
    client_secret: str
    redirect_uri: str
    grant_types: list[str]
    scopes: list[str]

class AuthorizationServer:
    """OAuth 2.0 Authorization Server."""

    def __init__(self):
        self.clients = {}
        self.auth_codes = {}  # code -> {client_id, user_id, redirect_uri, expires}
        self.access_tokens = {}  # token -> {client_id, user_id, scopes, expires}
        self.refresh_tokens = {}  # token -> {client_id, user_id, expires}

    def register_client(self, client_id: str, client_secret: str,
                        redirect_uri: str, grant_types: list = None,
                        scopes: list = None):
        self.clients[client_id] = OAuthClient(
            client_id=client_id,
            client_secret=client_secret,
            redirect_uri=redirect_uri,
            grant_types=grant_types or ["authorization_code"],
            scopes=scopes or ["openid", "profile"],
        )

    def authorize(self, client_id: str, redirect_uri: str,
                  scope: str = "", state: str = "",
                  response_type: str = "code") -> dict:
        """Authorization endpoint — validate and redirect."""
        client = self.clients.get(client_id)
        if not client:
            return {"error": "invalid_client"}
        if redirect_uri != client.redirect_uri:
            return {"error": "invalid_redirect_uri"}
        if "authorization_code" not in client.grant_types:
            return {"error": "unsupported_grant_type"}

        # Generate auth code
        code = secrets.token_urlsafe(32)
        self.auth_codes[code] = {
            "client_id": client_id,
            "redirect_uri": redirect_uri,
            "scope": scope,
            "expires": time.time() + 600,  # 10 min
        }

        # Build redirect URL
        params = {"code": code}
        if state:
            params["state"] = state
        return {
            "redirect": f"{redirect_uri}?{urlencode(params)}",
            "code": code,
        }

    def token(self, grant_type: str, code: str = None,
              client_id: str = None, client_secret: str = None,
              redirect_uri: str = None) -> dict:
        """Token endpoint — exchange code for tokens."""
        if grant_type != "authorization_code":
            return {"error": "unsupported_grant_type"}

        client = self.clients.get(client_id)
        if not client or client.client_secret != client_secret:
            return {"error": "invalid_client"}

        auth_data = self.auth_codes.get(code)
        if not auth_data:
            return {"error": "invalid_grant"}
        if time.time() > auth_data["expires"]:
            del self.auth_codes[code]
            return {"error": "invalid_grant"}
        if auth_data["client_id"] != client_id:
            return {"error": "invalid_grant"}
        if auth_data["redirect_uri"] != redirect_uri:
            return {"error": "invalid_grant"}

        # Issue tokens
        access_token = secrets.token_urlsafe(32)
        refresh_token = secrets.token_urlsafe(32)
        user_id = f"user-{secrets.token_hex(4)}"

        self.access_tokens[access_token] = {
            "client_id": client_id,
            "user_id": user_id,
            "scope": auth_data["scope"],
            "expires": time.time() + 3600,
        }
        self.refresh_tokens[refresh_token] = {
            "client_id": client_id,
            "user_id": user_id,
            "expires": time.time() + 86400 * 30,
        }

        # Clean up auth code
        del self.auth_codes[code]

        return {
            "access_token": access_token,
            "refresh_token": refresh_token,
            "token_type": "Bearer",
            "expires_in": 3600,
        }

    def refresh(self, refresh_token: str, client_id: str,
                client_secret: str) -> dict:
        """Refresh access token."""
        client = self.clients.get(client_id)
        if not client or client.client_secret != client_secret:
            return {"error": "invalid_client"}

        token_data = self.refresh_tokens.get(refresh_token)
        if not token_data:
            return {"error": "invalid_grant"}
        if time.time() > token_data["expires"]:
            del self.refresh_tokens[refresh_token]
            return {"error": "invalid_grant"}

        # Issue new access token
        access_token = secrets.token_urlsafe(32)
        self.access_tokens[access_token] = {
            "client_id": client_id,
            "user_id": token_data["user_id"],
            "scope": "",
            "expires": time.time() + 3600,
        }
        return {
            "access_token": access_token,
            "token_type": "Bearer",
            "expires_in": 3600,
        }

    def validate_token(self, access_token: str) -> dict | None:
        """Validate access token."""
        token_data = self.access_tokens.get(access_token)
        if not token_data:
            return None
        if time.time() > token_data["expires"]:
            del self.access_tokens[access_token]
            return None
        return token_data

class OIDCProvider(AuthorizationServer):
    """OpenID Connect provider — adds ID tokens."""

    def __init__(self):
        super().__init__()
        self.users = {}

    def add_user(self, user_id: str, email: str, name: str):
        self.users[user_id] = {"email": email, "name": name}

    def get_userinfo(self, access_token: str) -> dict | None:
        """OIDC UserInfo endpoint."""
        token_data = self.validate_token(access_token)
        if not token_data:
            return None
        user_id = token_data["user_id"]
        return self.users.get(user_id)

    def create_id_token(self, user_id: str, client_id: str,
                        nonce: str = None) -> str:
        """Create OIDC ID token (JWT)."""
        header = {"alg": "HS256", "typ": "JWT"}
        now = int(time.time())
        user = self.users.get(user_id, {})
        payload = {
            "iss": "https://auth.clinic.com",
            "sub": user_id,
            "aud": client_id,
            "exp": now + 3600,
            "iat": now,
            "email": user.get("email"),
            "name": user.get("name"),
        }
        if nonce:
            payload["nonce"] = nonce

        h = base64.urlsafe_b64encode(json.dumps(header).encode()).decode().rstrip("=")
        p = base64.urlsafe_b64encode(json.dumps(payload).encode()).decode().rstrip("=")
        message = f"{h}.{p}"
        sig = hmac.new(b"oidc-secret", message.encode(), hashlib.sha256).digest()
        s = base64.urlsafe_b64encode(sig).decode().rstrip("=")
        return f"{message}.{s}"

def detect_oauth_issues(code: str) -> list[str]:
    """Detect OAuth security issues."""
    issues = []
    code_lower = code.lower()
    if "implicit" in code_lower:
        issues.append("Implicit flow — deprecated, use auth code + PKCE")
    if "password" in code_lower and "grant" in code_lower:
        issues.append("Password grant — deprecated, use auth code")
    if "state" not in code_lower and "authorize" in code_lower:
        issues.append("Missing state parameter — CSRF risk")
    if "pkce" not in code_lower and "code_challenge" not in code_lower:
        issues.append("Missing PKCE — auth code interception risk")
    if "redirect_uri" in code_lower and "validate" not in code_lower:
        issues.append("Redirect URI not validated")
    return issues
