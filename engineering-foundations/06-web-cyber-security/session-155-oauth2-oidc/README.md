# جلسهٔ ۱۵۵ — OAuth 2.0 & OpenID Connect

## اهداف یادگیری
- OAuth 2.0 flows (auth code, client credentials)
- OIDC ID tokens
- PKCE (Proof Key for Code Exchange)
- State parameter (CSRF protection)
- Token endpoint security
- Common OAuth vulnerabilities

## پیش‌نیازها
- session-153 (JWT)، 154 (2FA)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — OAuth Roles

```
Resource Owner (user) → Authorization Server → Client App → Resource Server
```

## مبحث ۲ — Grant Types

| Grant | Use Case | Security |
|---|---|---|
| **Authorization Code** | Web apps | Best (with PKCE) |
| **Client Credentials** | Machine-to-machine | No user context |
| **Refresh Token** | Token renewal | Secure storage |
| ~~Implicit~~ | Browser-only | DEPRECATED |
| ~~Password~~ | Direct credentials | DEPRECATED |

## مبحث ۳ — Authorization Code Flow + PKCE

```
1. Client → /authorize?client_id=X&redirect_uri=Y&code_challenge=Z&state=S
2. User authenticates → consent
3. Server → redirect?code=AUTH_CODE&state=S
4. Client → /token {code, code_verifier}
5. Server → access_token + refresh_token + id_token
```

## مبحث ۴ — OIDC ID Token

```json
{
  "iss": "https://auth.example.com",
  "sub": "user-123",
  "aud": "client-id",
  "exp": 1234567890,
  "email": "user@example.com",
  "name": "User Name"
}
```

## مبحث ۵ — کد

`src/oauth_lab.py`:
- `AuthorizationServer` — full OAuth implementation
- `OIDCProvider` — OpenID Connect extension
- `authorize()` — auth code generation
- `token()` — code exchange
- `refresh()` — token renewal
- `validate_token()` — access token check
- `detect_oauth_issues()` — security scanner

`src/test_oauth.py` — ۹ تست.

## مبحث ۶ — Security Requirements

| Requirement | Why |
|---|---|
| State parameter | CSRF protection |
| PKCE | Auth code interception |
| Redirect URI validation | Open redirect |
| HTTPS only | Token interception |
| Short-lived tokens | Limit exposure |
| Client secret | Server-side only |

## مبحث ۷ — Pitfalls

| Pitfall | Fix |
|---|---|
| Implicit flow | use auth code + PKCE |
| No state param | CSRF vulnerability |
| No PKCE | auth code theft |
| Token in URL | use POST body |
| Long-lived tokens | short expiry + refresh |

## کد
- OAuth server + OIDC + security checks + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Auth code theft | no PKCE | code_challenge/verifier |
| CSRF on callback | no state | state parameter |
| Token leakage | URL params | POST + HTTPS |
| Open redirect | unvalidated URI | whitelist redirect URIs |

## بهترین Practices
- [ ] Authorization Code + PKCE always
- [ ] State parameter on every request
- [ ] Validate redirect URIs strictly
- [ ] HTTPS for all endpoints
- [ ] Short-lived access tokens
- [ ] Refresh token rotation
- [ ] Client secrets server-side only
- [ ] Scope minimization

## جمع‌بندی

OAuth 2.0 و OIDC را آموختید.

**جلسهٔ بعدی:** session-156 — RBAC & ABAC

## لینک‌های مرتبط
- session-153 — JWT refresh
- session-152 — JWT structure
- session-156 — authorization models
- session-137 — access control
