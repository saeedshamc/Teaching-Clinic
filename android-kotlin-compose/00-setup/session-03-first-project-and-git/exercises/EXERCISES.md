# تمرین‌های جلسه ۳ — اولین پروژه و Git

## آسان

1. **پروژه Kotlin/JVM**: یک پروژهٔ Hello World با Kotlin بسازید و اجرا کنید.
2. **پروژه Compose**: یک اپ Empty Activity بسازید و روی emulator اجرا کنید.
3. **gitignore**: فایل `.gitignore` را در پروژه بسازید و `git status` را چک کنید که `build/` و `local.properties` نادیده گرفته شده‌اند.

## متوسط

4. **خواندن کد**: در `app/build.gradle.kts` خط `compileSdk`، `minSdk`، `targetSdk` را پیدا و مقدارشان را بنویسید.
5. **Version Catalog**: در `gradle/libs.versions.toml` سه dependency را پیدا کنید و alias آن‌ها را بنویسید.

## سخت

6. **ساختار ماژولار**: پروژه را به دو ماژول (`:app` و `:core`) تقسیم کنید — فعلاً خالی، فقط برای دیدن ساختار.
7. **Gitignore پیشرفته**: برای `google-services.json` یک قانون اضافه کنید که فایل واقعی نادیده گرفته شود ولی `google-services.json.example` commit شود.
