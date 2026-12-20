# جلسهٔ ۱۴۶ — Deploy روی Azure App Service

## اهداف یادگیری
- Azure App Service چیست و چه زمانی مناسب است
- Publish Profile و deployment methods
- App Service Plan tiers و scaling
- Application Insights برای monitoring
- Environment variables و connection strings در Azure
- GitHub Actions برای continuous deployment به Azure

## پیش‌نیازها
- session-145 (Publish و Deploy)
- Azure fundamentals (اختیاری)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Azure App Service چیست؟

PaaS برای ASP.NET Core — بدون مدیریت VM:
- Auto-scaling بر اساس load
- SSL certificate managed
- Custom domain
- Deployment slots (blue-green)

## مبحث ۲ — ایجاد App Service

**Azure Portal:**
1. Create Resource → Web App
2. Runtime stack: `.NET 10`
3. OS: Linux
4. Plan: `B1` (basic) برای dev، `S1` برای prod

**CLI:**
```bash
az webapp up --name clinic-api --resource-group rg-clinic --runtime "DOTNET|10.0"
```

## مبحث ۳ — Publish Profile

در Portal → Deployment Center → Download publish profile:
- `AzureDemo146.csproj.PublishProfiles/clinic-api.pubxml`
- `dotnet publish /p:PublishProfile=clinic-api` — direct deploy

## مبحث ۴ — Configuration در Azure

```bash
az webapp config appsettings set \
  --name clinic-api \
  --resource-group rg-clinic \
  --settings ConnectionStrings__Default="Host=..." ASPNETCORE_ENVIRONMENT=Production
```

یا در Portal → Configuration → Application settings.

## مبحث ۵ — Deployment Slots

- `staging` slot برای testing قبل از swap به `production`
- swap بدون downtime
- slot-specific app settings

## مبحث ۶ — GitHub Actions Deploy

`project/solution/.github/workflows/deploy.yml` — publish + `azure/webapps-deploy` action.

## مبحث ۷ — Application Insights

```csharp
builder.Services.AddApplicationInsightsTelemetry();
```

یا از Portal بدون code change — auto-instrumentation.

## اشتباهات رایج
- publish profile با secrets در git commit
- `ASPNETCORE_ENVIRONMENT` روی Production تنظیم نشده
- استفاده از Free/Shared tier برای production
- عدم استفاده از deployment slots برای zero-downtime

## جمع‌بندی

`src/` یک minimal API با health check است — برای Azure App Service آماده. `dotnet build` موفق.

**جلسهٔ بعدی:** session-147 — Monitoring و OpenTelemetry
