# تمرین‌های جلسه ۶۴

## آسان
1. یک whitelist از domainها اضافه کنید که فقط آن‌ها اجازهٔ open remote داشته باشند.
2. به remote window یک `certificate-error` handler اضافه کنید که cert نامعتبر را reject کند.

## متوسط
3. remote window را طوری تنظیم کنید که فقط URLهای هم‌origin با URL اولیه را navigation اجازه دهد.
4. یک `webRequest` filter اضافه کنید که remote window نتواند به domainهای مشکوک (tracking, ads) درخواست بزند.

## سخت
5. `WebContentsView` را به‌جای BrowserWindow جداگانه برای remote content استفاده کنید (مدرن‌ترین روش).
6. یک proxy authentication handler برای remote session اضافه کنید.
