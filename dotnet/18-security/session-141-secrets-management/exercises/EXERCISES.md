# تمرین‌های جلسهٔ ۱۴۱

## آسان
۱. `dotnet user-secrets set` را برای `Jwt:SigningKey` اجرا کنید و Program را دوباره run کنید.
۲. یک env var `Jwt__Issuer` ست کنید و ببینید آیا appsettings را override می‌کند.

## متوسط
۳. `appsettings.Staging.json` اضافه کنید و با `DOTNET_ENVIRONMENT=Staging` تست کنید.
۴. یک `IConfiguration` extension بنویسید که `GetRequiredSecret(key)` بسازد که اگر null بود exception بدهد.

## سخت
۵. `Azure.Extensions.AspNetCore.Configuration.Secrets` package اضافه کنید و Key Vault را با `DefaultAzureCredential` وصل کنید (نیازمند Azure subscription — فقط config بنویسید).
۶. یک `SecretsValidator` بنویسید که در startup همهٔ required secrets را چک کند و اگر missing بود app را fail کند.
