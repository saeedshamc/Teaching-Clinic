# پروژه: Secrets-Ready App

یک ASP.NET Core app بسازید که:
- `appsettings.json` فقط non-secret config داشته باشد
- `Jwt:SigningKey` از user-secrets/env var خوانده شود
- `SecretsValidator` در startup همهٔ required secrets را چک کند
- در CI یک step برای inject secrets از GitHub Secrets داشته باشد

## معیار موفقیت
- `dotnet build` + `dotnet run` بدون secret → خطای واضح در startup
- با user-secret → app بالا می‌آید
- README تفاوت dev/prod secrets را توضیح دهد
