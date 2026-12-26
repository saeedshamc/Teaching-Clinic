# تمرین‌ها — جلسهٔ ۱۵۹

## آسان
1. `CORSConfig` را برای regex-based origin matching (مثل `*.example.com`) هم اضافه کنید — با احتیاط.
2. `TLSConfig` را برای `ssl_options` (مثل `SSL_OP_NO_SSLv2`) هم پشتیبانی کنید.

## متوسط
3. `CertificateChecker` برای expiry monitoring و alert قبل از انقضا بنویسید.
4. `MixedContentDetector` برای HTML scanning و یافتن HTTP resources در HTTPS page اضافه کنید.

## سخت
5. `CORSProxyTester` برای test آیا origin واقعاً CORS-restricted است یا فقط browser-enforced بنویسید.
6. `TLSFingerprint` برای JA3/JA4 fingerprinting پیاده کنید (defensive — برای bot detection).
