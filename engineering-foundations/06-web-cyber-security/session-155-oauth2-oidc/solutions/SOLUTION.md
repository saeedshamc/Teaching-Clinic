# راه‌حل‌ها — جلسهٔ ۱۵۵

۱. code_challenge = SHA256(verifier) → verify on token exchange.
۲. validate access token → extract user_id → return user claims.
۳. check expiry → auto-refresh → retry request.
۴. check requested scope ⊆ allowed → reject excess.
۵. check all OAuth security requirements → report gaps.
۶. client registry per tenant → isolated configs.
