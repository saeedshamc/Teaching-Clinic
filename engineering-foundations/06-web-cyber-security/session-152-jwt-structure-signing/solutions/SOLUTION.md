# راه‌حل‌ها — جلسهٔ ۱۵۲

۱. RSA keypair → sign with private → verify with public.
۲. separate validation functions per claim.
۳. fetch JWKS → cache keys → verify kid → rotate.
۴. POST token → get active/sub/exp → validate.
۵. check header alg vs expected → reject mismatches.
۶. generate malformed JWTs → test parser robustness.
