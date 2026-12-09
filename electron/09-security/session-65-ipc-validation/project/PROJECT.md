# پروژه — Secure API Gateway

یک لایهٔ IPC abstraction بسازید که:
- همهٔ channelها را با schema تعریف کند
- rate limiting per-channel داشته باشد
- audit log کامل داشته باشد
- یک UI برای مشاهدهٔ stats و logs داشته باشد
- circuit breaker برای channelهای fail-prone

## معیارهای ارزیابی
- [ ] همهٔ IPC calls از طریق gateway
- [ ] zod schemas برای همهٔ inputs
- [ ] rate limiting کار می‌کند
- [ ] audit log قابل مشاهده در UI
- [ ] circuit breaker تست شده
