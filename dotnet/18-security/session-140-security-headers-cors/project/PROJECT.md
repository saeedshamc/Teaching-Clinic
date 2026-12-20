# پروژه: Secure API Gateway

یک ASP.NET Core API بسازید که:
- Security headers middleware کامل (شامل CSP)
- CORS policy برای ۲ origin مشخص
- `/health` endpoint بدون auth
- Rate limiting ساده (مثلاً ۱۰۰ request/دقیقه per IP)

## معیار موفقیت
- `dotnet build` موفق
- `dotnet run` و curl به `/api/patients` با origin مجاز → 200، با origin غیرمجاز → بدون CORS header
- README جدول headerها را مستند کند
