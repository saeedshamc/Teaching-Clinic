# تمرین‌های جلسه ۱۱۲ — راه‌اندازی Firebase

## آسان
1. `flutterfire configure` را روی یک پروژهٔ تست اجرا کنید و `firebase_options.dart` را بررسی کنید.
2. `Firebase.app().options` را چاپ کنید و projectId را پیدا کنید.

## متوسط
3. `google-services.json` را در `android/app/` بگذارید و `build.gradle` را بررسی کنید.
4. برای iOS، `GoogleService-Info.plist` را در Xcode به Runner اضافه کنید.

## سخت
5. دو محیط (dev/prod) با دو پروژهٔ Firebase جدا بسازید و `flutterfire configure --project=xxx` را برای هرکدام امتحان کنید.
6. `firebase_options.dart` را برای web و Windows هم تولید کنید و تفاوت‌ها را مقایسه کنید.
