# پاسخ تمرین‌های پروژه ۱۶

## آسان

### ۱. Write contact
```dart
final message = NdefMessage([
  MimeRecord('text/plain', 'John Doe'),
  MimeRecord('text/plain', '+1234567890'),
  MimeRecord('text/plain', 'john@example.com'),
]);
await ndef.write(message);
```

### ۲. QR fallback
```dart
QrImageView(data: 'BEGIN:VCARD\nFN:John\nTEL:+123\nEND:VCARD')
```

## متوسط

### ۳. Multiple records
```dart
// هر record یک field است
// NDEF message می‌تواند چند record داشته باشد
```

### ۴. Capacity check
```dart
final capacity = ndef.maxSize; // bytes
final messageSize = message.byteLength;
if (messageSize > capacity) showError('Tag full');
```

## سخت

### ۵. Photo card
```dart
// عکس را resize کنید → base64 → chunked records
// یا URL به cloud image
```

### ۶. Tap-to-share
```dart
// در onDiscovered: parse records → Contact object
// showDialog confirm → add to contacts
```
