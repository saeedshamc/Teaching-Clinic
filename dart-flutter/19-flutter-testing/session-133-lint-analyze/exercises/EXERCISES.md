# تمرین‌های جلسه ۱۳۳ — Lint و dart analyze

## آسان
1. `dart analyze` را روی پروژه اجرا کنید و خروجی را بررسی کنید.
2. `prefer_single_quotes` را در `analysis_options.yaml` فعال کنید.

## متوسط
3. `dart fix --apply` را اجرا کنید و تغییرات را بررسی کنید.
4. `avoid_print` را فعال کنید و `print` را به `debugPrint` تبدیل کنید.

## سخت
5. یک custom lint rule اضافه کنید (مثلاً `prefer_english_comments`).
6. `flutter analyze --fatal-infos` را در CI تنظیم کنید.
7. `directives_ordering` را فعال و import order را درست کنید.
