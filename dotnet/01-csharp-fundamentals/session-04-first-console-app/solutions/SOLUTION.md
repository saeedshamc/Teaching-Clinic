# پاسخ تمرین‌های جلسه ۴

## آسان
1. `dotnet new console -n A && dotnet run --project A` — برای هر سه تکرار.
2. `bin/` شامل DLL/EXE نهایی؛ `obj/` شامل فایل‌های میانی (assets، refs، generated). هر دو با build بازتولید می‌شوند.
3. `dotnet publish App -c Release` → خروجی در `App/bin/Release/net10.0/publish/` شامل exe/dll قابل اجرا.

## متوسط
4. مثل `Greeter.cs` در src — namespace + public class + استفاده در Program.cs.
5. تغییر TFM نیازمند SDK متناظر است؛ `dotnet restore` پس از تغییر.

## سخت
6. `global.json` با `{"sdk":{"version":"10.0.300"}}` — داخل پوشه نسخهٔ pin می‌شود؛ بیرون ممکن است نسخهٔ دیگری انتخاب شود.
