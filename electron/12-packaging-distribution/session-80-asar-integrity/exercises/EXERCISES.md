# تمرین‌های جلسه ۸۰

## آسان
1. `npm run pack:asar` را اجرا کنید و خروجی را ببینید.
2. `npx asar list dist/app.asar` را اجرا کنید.

## متوسط
3. `asarUnpack` را برای یک فایل `.node` تنظیم کنید.
4. `OnlyLoadAppFromAsar` fuse را فعال کنید.

## سخت
5. `EnableEmbeddedAsarIntegrityValidation` را با `@electron/fuses` فعال کنید.
6. یک فایل را از asar extract کنید و محتوایش را بررسی کنید.
