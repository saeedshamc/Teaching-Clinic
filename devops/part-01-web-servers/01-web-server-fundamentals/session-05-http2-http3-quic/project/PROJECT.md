# پروژهٔ جلسهٔ ۵ — h2 Verification Kit

یک اسکریپت `verify-h2.sh` بنویسید که برای هر URL:
- ALPN negotiation را با openssl چک کند
- HTTP version واقعی را با curl بگیرد
- اگر h2 نبود fail کند

## راه‌حل

`src/lab/test.sh` همین کار را برای nginx lab انجام می‌دهد — آن را برای URL دلخواه تعمیم دهید.
