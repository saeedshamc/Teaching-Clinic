# تمرین‌های جلسه ۱۴۵ — Screenshot Test

## آسان

1. **deps**: `paparazzi` و `robolectric` را به test dependencies اضافه کنید.
2. **rule**: `createComposeRule` برای render کردن composable.

## متوسط

3. **snapshot**: `paparazzi.snapshot { }` برای گرفتن screenshot.
4. **device**: `DeviceConfig.PIXEL_5` برای تنظیم دستگاه.

## سخت

5. **record**: `./gradlew recordPaparazziDebug` برای ساخت baseline.
6. **verify**: `./gradlew verifyPaparazziDebug` برای مقایسه.
