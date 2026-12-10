# پاسخ تمرین‌های جلسه ۱

## آسان
1. `dotnet --version` → مثلاً `10.0.300`
2. معمولاً چندین Runtime (Microsoft.NETCore.App و Microsoft.AspNetCore.App) برای هر نسخه نصب می‌شود.
3. `dotnet new console -n MyFirstApp && cd MyFirstApp && dotnet run`

## متوسط
4. فایل `global.json`:
```json
{ "sdk": { "version": "10.0.300", "rollForward": "latestFeature" } }
```
با این فایل، `dotnet --version` در همان پوشه همان نسخه را برمی‌گرداند.

5. `--version` فقط شمارهٔ SDK را می‌دهد؛ `--info` جزئیات کامل (SDKها، Runtimeها، مسیر نصب، متغیرهای محیطی) را نشان می‌دهد.

## سخت
6. `dotnet-install.sh --channel 8.0` برای نصب موازی، سپس در هر پوشه `global.json` با نسخهٔ موردنظر. `rollForward` تعیین می‌کند اگر نسخهٔ دقیق نبود چه نسخه‌ای انتخاب شود.
