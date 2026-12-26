# تمرین‌ها — جلسهٔ ۱۵۴

## آسان
1. `TOTP` را برای `get_provisioning_uri` با custom parameters هم اضافه کنید.
2. `SMSOTP` را برای `resend_cooldown` (prevent spam) هم پیاده کنید.

## متوسط
3. `WebAuthnFlow` برای FIDO2/WebAuthn authentication بنویسید.
4. `BackupCodeManager` برای hashed backup code storage اضافه کنید.

## سخت
5. `MFABypassDetector` برای detect 2FA bypass attempts بنویسید.
6. `RiskBasedMFA` برای adaptive MFA (risk score → require 2FA) پیاده کنید.
