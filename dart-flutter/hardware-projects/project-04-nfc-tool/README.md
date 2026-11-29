# پروژه ۴ — NFC Tool

## اهداف یادگیری
- بررسی در دسترس بودن NFC با `nfc_manager`
- خواندن تگ با `startSession(onDiscovered:)`
- استخراج `identifier` تگ
- مدیریت session و stop

## پیش‌نیازها
- async/await و PlatformException

## سخت‌افزار
- NFC radio

## تئوری
- `NfcManager.instance.isAvailable()` چک می‌کند NFC هست یا نه
- `startSession` اسکن را شروع می‌کند؛ `onDiscovered` وقتی تگ نزدیک شود صدا می‌زند
- `tag.data['identifier']` شناسهٔ یکتای تگ است
- `stopSession()` session را می‌بندد (باید صدا بزنید وگرنه NFC قفل می‌ماند)

## خطاهای رایج
- Android: `<uses-permission android:name="android.permission.NFC"/>` در Manifest
- iOS: `NFCReaderUsageDescription` در Info.plist
- فراموش `stopSession` → session معلق

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
