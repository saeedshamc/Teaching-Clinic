# تمرین‌ها — جلسهٔ ۱۶۰

## آسان
1. `SecretScanner` را برای patternها (Slack webhook, Discord webhook, MongoDB URI) هم اضافه کنید.
2. `EnvVarManager` را برای `.env.example` generator (names only, no values) هم پیاده کنید.

## متوسط
3. `SecretRotationScheduler` برای auto-rotation بر اساس TTL اضافه کنید.
4. `VaultClient` برای integration با HashiCorp Vault API (mock) بنویسید.

## سخت
5. `SecretEncryption` برای encrypt secrets at rest (AES-256-GCM با master key) پیاده کنید.
6. `SecretLeakResponse` برای automated response به detected leak (rotate + notify + audit) بنویسید.
