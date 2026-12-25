# پروژه: High-Performance Nginx

- `nginx-advanced.conf` را در ef-vm apply و تست کنید
- upstream با ۲ backend واقعی بسازید و LB را verify کنید
- rate limit را با curl bombardment تست کنید (باید 429/503 بدهد)
- proxy cache را با X-Cache-Status verify کنید

## معیار موفقیت
- LB requests بین backendها توزیع شود
- rate limit بعد از burst فعال شود
- cache HIT/MISS درست کار کند
