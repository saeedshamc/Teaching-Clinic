# تمرین‌های جلسه ۲ — SDK، Emulator و دیباگ

## آسان

1. **نصب SDK کامل**: در SDK Manager تب SDK Tools را باز کنید و مطمئن شوید Build-Tools، Command-line Tools، Emulator و Platform-Tools نصب‌اند.
2. **ساخت AVD**: یک AVD با Pixel 7 و آخرین API level بسازید و بوت کنید.
3. **adb devices**: `adb devices` را اجرا کنید و خروجی را تفسیر کنید.

## متوسط

4. **Wireless Debugging**: یک بار Wireless debugging را روی گوشی واقعی امتحان کنید و مراحل pair را مستند کنید.
5. **sdkmanager**: با `sdkmanager --list` یک پلتفرم قدیمی (مثلاً android-30) را لیست و نصب کنید.

## سخت

6. **رفع خطای SDK location**: عمداً `local.properties` را حذف کنید و sync را ببینید؛ سپس با `sdk.dir=` رفع کنید.
7. **چند AVD**: دو AVD با API levelهای مختلف بسازید و تفاوت رفتار اپ‌ها را حدس بزنید.
