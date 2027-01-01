# پروژهٔ جلسهٔ ۹ — Three-Tier Mini Platform

یک lab بسازید:
- ۳ backend app (هر کدام endpoint `/health` و `/` برمی‌گردانند)
- یک nginx load balancer با `least_conn`
- تست: ۱۰ request → توزیع، `/health` همه ۲۰۰
- README: چرا این معماری بهتر از expose مستقیم backendهاست؟

## راه‌حل

از `src/lab/` فعلی استفاده کنید و backend سوم را اضافه کنید؛ `least_conn` را فعال کنید.
