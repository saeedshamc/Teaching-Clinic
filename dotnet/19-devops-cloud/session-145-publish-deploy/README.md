# جلسهٔ ۱۴۵ — Publish و Deploy برای ASP.NET Core

## اهداف یادگیری
- `dotnet publish` و تفاوت آن با `dotnet build`
- Publish Profiles (FolderProfile, WebDeploy)
- `appsettings.{Environment}.json` برای environment-specific config
- deployment به Linux (systemd)، IIS/Windows، و container
- Blue-green و rolling deployment concepts

## پیش‌نیازها
- ASP.NET Core fundamentals
- Configuration در session قبلی (appsettings)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — build vs publish

| | build | publish |
|---|---|---|
| خروجی | bin/Debug یا bin/Release | publish/ |
| dllهای NuGet | جدا | copy شده در یک folder |
| اجرا | `dotnet run` یا dll مستقیم | `dotnet app.dll` یا exe |
| مناسب | توسعه | deployment |

```bash
dotnet publish -c Release -o ./publish
```

## مبحث ۲ — Publish Profile

`src/Properties/PublishProfiles/FolderProfile.pubxml`:

```xml
<PublishProvider>FileSystem</PublishProvider>
<PublishUrl>publish</PublishUrl>
<Configuration>Release</Configuration>
<DeleteExistingFiles>true</DeleteExistingFiles>
```

```bash
dotnet publish /p:PublishProfile=FolderProfile
```

انواع دیگر: `AzureAppService`, `WebDeploy`, `IISWebDeploy` — هر کدام target خاصی دارند.

## مبحث ۳ — Environment-Specific Config

```
appsettings.json          # defaults
appsettings.Development.json
appsettings.Production.json
```

در publish folder فقط `appsettings.json` + `appsettings.Production.json` کپی می‌شود.

## مبحث ۴ — Linux Deployment (systemd)

```ini
# /etc/systemd/system/clinic-api.service
[Unit]
Description=Clinic API
After=network.target

[Service]
WorkingDirectory=/var/www/clinic
ExecStart=/usr/bin/dotnet /var/www/clinic/PublishDemo145.dll
Restart=always
Environment=ASPNETCORE_ENVIRONMENT=Production
Environment=ASPNETCORE_URLS=http://+:8080

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl enable clinic-api
sudo systemctl start clinic-api
```

## مبحث ۵ — IIS/Windows Deployment

`web.config` در publish output خودکار تولید می‌شود:

```xml
<system.webServer>
  <handlers>
    <add name="aspNetCore" path="*" verb="*"
         modules="AspNetCoreModuleV2" resourceType="Unspecified" />
  </handlers>
  <aspNetCore processPath="dotnet" arguments=".\PublishDemo145.dll"
              stdoutLogEnabled="false" stdoutLogFile=".\logs\stdout" />
</system.webServer>
```

## مبحث ۶ — Deploy Script

`project/solution/deploy.sh` — publish + zip + scp + restart.

## اشتباهات رایج
- `dotnet build` را برای deploy استفاده کردن (publish output کامل نیست)
- `appsettings.Production.json` با secrets در git
- فراموش کردن `ASPNETCORE_ENVIRONMENT=Production` روی سرور
- publish بدون `-c Release`

## جمع‌بندی

`src/` یک minimal API با publish profile و production config است — `dotnet publish` موفق و `publish/` output کامل تولید شد.

**جلسهٔ بعدی:** session-146 — Azure App Service
