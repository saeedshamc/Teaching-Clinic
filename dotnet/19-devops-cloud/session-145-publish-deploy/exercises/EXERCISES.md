# تمرین‌های جلسهٔ ۱۴۵

## آسان
۱. `dotnet publish -c Release -r linux-x64 --self-contained false` را امتحان کنید.
۲. یک `appsettings.Staging.json` اضافه کنید.

## متوسط
۳. یک GitHub Actions job برای deploy به سرور با `scp` بنویسید.
۴. `web.config` را برای IIS با `stdoutLogEnabled="true"` تنظیم کنید.

## سخت
۵. یک blue-green deployment script بنویسید که دو instance را swap کند.
۶. `dotnet publish` را با trimming (`<PublishTrimmed>true</PublishTrimmed>`) تست کنید.
