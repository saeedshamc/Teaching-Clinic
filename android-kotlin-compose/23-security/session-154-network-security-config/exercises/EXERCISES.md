# تمرین‌های جلسه ۱۵۴ — Network Security Config

## آسان

1. **xml**: `network_security_config.xml` را در `res/xml` بسازید.
2. **manifest**: `android:networkSecurityConfig` را در `<application>` اضافه کنید.

## متوسط

3. **cleartext**: `cleartextTrafficPermitted="false"` در base-config.
4. **domain**: `domain-config` برای localhost/emulator.

## سخت

5. **pin**: certificate pinning برای domain حساس.
6. **debug**: `debug-overrides` برای user CA در debug.
