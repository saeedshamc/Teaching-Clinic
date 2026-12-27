# تمرین‌ها — جلسهٔ ۳

## آسان

1. یک `.gitignore` کامل برای پروژهٔ Vite + Three.js + Blender بساز.
2. `validateAssetFile` را برای فایل `.exr` تست کن (باید pass شود).
3. `generateAssetsMd` را برای ۳ asset مختلف اجرا کن و خروجی را بررسی کن.

## متوسط

4. یک `AssetBudget` کلاس بساز که مجموع size یک folder را چک کند و اگر از بودجه گذشت warning بدهد.
5. `validateLicenses` را گسترش بده که licenseهای مشکوک مثل "found on google" را هم flag کند.
6. یک `git lfs` helper بنویس که خروجی `git lfs ls-files` را parse کند و حجم total را حساب کند.

## سخت

7. یک `AssetScanner` بنویس که کل directory را scan کند، همهٔ assetها را validate کند و report تولید کند.
8. برای Blender یک `blender-asset-pipeline.md` بنویس که workflow کامل Blender→glTF→web را مستند کند.
9. یک pre-commit hook بنویس که قبل از commit، asset governance را اجرا کند و اگر violation بود commit را block کند.
