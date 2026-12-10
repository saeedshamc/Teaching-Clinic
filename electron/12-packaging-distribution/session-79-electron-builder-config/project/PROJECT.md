# پروژه — Production Config

برای یک اپ واقعی خود `electron-builder.yml` کامل بنویسید:
- `appId` و `productName`
- icons برای هر پلتفرم (حداقل placeholder)
- `files` با exclude های مناسب
- `asarUnpack` برای native modules
- `fileAssociations` یا `protocols`
- `nsis` و `dmg` تنظیمات

## معیارهای ارزیابی
- [ ] yml کامل و valid
- [ ] icons تعریف شده
- [ ] hooks اختیاری
- [ ] `npm run dist` بدون خطا
