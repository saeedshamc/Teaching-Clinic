# تمرین‌ها — جلسهٔ ۹۳

## آسان
1. `/data` را با Origin: http://localhost:3000 تست کنید — ACAO باید باشد.
2. `/data` را با Origin: https://evil.com تست کنید — ACAO نباید باشد.

## متوسط
3. Preflight request را با OPTIONS تست کنید — Access-Control-Allow-Methods را چک کنید.
4. `Access-Control-Allow-Credentials` را برای authenticated endpoints اضافه کنید.

## سخت
5. Dynamic origin validation را پیاده کنید — regex یا function.
6. CORS را برای subdomain wildcard پیاده کنید — *.example.com.
