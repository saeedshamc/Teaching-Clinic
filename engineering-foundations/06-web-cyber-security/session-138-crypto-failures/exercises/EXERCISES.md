# تمرین‌ها — جلسهٔ ۱۳۸

## آسان
1. `hash_password` را برای Argon2id هم پیاده کنید (argparse library).
2. `detect_hardcoded_secrets` را برای JWT tokens و connection strings هم گسترش دهید.

## متوسط
3. `KeyDerivation` برای derive encryption key از password (با salt) بنویسید.
4. `CertificateValidator` برای check cert expiry و chain بنویسید.

## سخت
5. `CryptoAuditor` برای scan codebase و report all crypto issues بسازید.
6. `SecretRotator` برای automate key rotation schedule پیاده کنید.
