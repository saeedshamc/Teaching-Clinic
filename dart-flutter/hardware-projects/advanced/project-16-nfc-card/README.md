# پروژه ۱۶ — NFC Business Card (پیشرفته)

## اهداف یادگیری
- `nfc_manager` برای write روی NDEF tag
- `Ndef` message format (records, payload)
- QR code fallback برای دستگاه‌های بدون NFC
- ساخت digital business card با contact info

## پیش‌نیازها
- project ۴ (NFC read)
- QR code concepts

## سخت‌افزار
- NFC tag (NTAG213/215/216) + Camera برای QR

## تئوری
- `Ndef.from(tag)` → `ndef.write(NdefMessage([...]))`
- `NdefRecord` با type, identifier, payload
- `MimeRecord('text/plain', ...)` برای text
- `UriRecord` برای URL
- NDEF message max size: NTAG213=144 bytes, NTAG215=504, NTAG216=888

## نکات
- Tag باید NDEF formatted باشد → `Ndef.isNdef`
- Write فقط یک‌بار ممکن است (NDEF overwrite)
- iOS: فقط background tag reading پشتیبانی می‌شود (foreground limited)

## اجرا
```bash
flutter create . --platforms=android,ios
flutter pub get
flutter run
```
