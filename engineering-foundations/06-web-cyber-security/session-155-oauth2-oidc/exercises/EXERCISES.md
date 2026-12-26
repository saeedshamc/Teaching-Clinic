# تمرین‌ها — جلسهٔ ۱۵۵

## آسان
1. `AuthorizationServer` را برای PKCE (code_challenge/code_verifier) هم پیاده کنید.
2. `OIDCProvider` را برای `get_userinfo` با proper token validation هم اضافه کنید.

## متوسط
3. `OAuthClient` برای automatic token refresh هم بنویسید.
4. `ScopeValidator` برای enforce scope restrictions اضافه کنید.

## سخت
5. `OAuthSecurityAuditor` برای detect misconfigurations در OAuth setup بنویسید.
6. `MultiTenantOAuth` برای per-tenant client registration پیاده کنید.
