# تمرین‌ها — جلسهٔ ۱۴۲

## آسان
1. `SecurityLogger` را برای `export_jsonl` (JSON Lines format) هم اضافه کنید.
2. `SSRFProtector` را برای DNS resolution check هم پیاده کنید.

## متوسط
3. `LogAnalyzer` برای detect suspicious patterns (brute force, scanning) بنویسید.
4. `SSRFChainDetector` برای detect redirect chains به internal IPs اضافه کنید.

## سخت
5. `SIEMConnector` برای send logs به external SIEM (mock) پیاده کنید.
6. `ZeroTrustValidator` برای verify every request (not just URL) بنویسید.
