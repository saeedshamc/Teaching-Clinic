# پاسخ تمرین‌های پروژه ۴

## آسان

### ۱. HEX UID
```dart
final id = tag.data['identifier'];
// تبدیل به hex با map(b => b.toRadixString(16))
```

### ۲. Cancel
```dart
onPressed: () => NfcManager.instance.stopSession()
```

## متوسط

### ۳. History
```dart
final List<String> _history = [];
// در onDiscovered: _history.add(tagInfo); setState(() {});
```

### ۴. NDEF read
```dart
final ndef = Ndef.from(tag);
final message = await ndef?.read();
for (final record in message?.records ?? []) {
  print(String.fromCharCodes(record.payload));
}
```

## سخت

### ۵. NDEF write — از پروژه ۱۶ الگو بگیرید.

### ۶. Tech list
```dart
tag.techList // e.g. ['android.nfc.tech.IsoDep', 'android.nfc.tech.Ndef']
```
