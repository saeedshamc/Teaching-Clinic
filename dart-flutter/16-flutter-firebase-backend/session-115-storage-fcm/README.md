# جلسه ۱۱۵ — Firebase Storage و FCM

## اهداف یادگیری
- آپلود و دانلود فایل با Firebase Storage
- `putFile`, `putData`, `getDownloadURL`
- FCM: درخواست permission، دریافت token، foreground/background messages
- Local notifications برای foreground
- ارسال notification از Firebase Console

## پیش‌نیازها
- جلسه‌های ۱۱۲–۱۱۴ (Firebase setup, Auth, Firestore)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### Firebase Storage
فایل‌ها را در Google Cloud Storage ذخیره می‌کند — برای عکس پروفایل، مستندات، مدیا.

### آپلود فایل
```dart
import 'package:firebase_storage/firebase_storage.dart';
import 'dart:io';

final storage = FirebaseStorage.instance;

// Upload from file
final file = File('/path/to/image.jpg');
final ref = storage.ref('uploads/${DateTime.now().millisecondsSinceEpoch}.jpg');
final snapshot = await ref.putFile(file);
final url = await snapshot.ref.getDownloadURL();

// Upload bytes
final bytes = await file.readAsBytes();
await ref.putData(bytes);

// With metadata
await ref.putFile(file, SettableMetadata(
  contentType: 'image/jpeg',
  customMetadata: {'uploadedBy': 'user123'},
));
```

### دانلود
```dart
// Download URL
final url = await storage.ref('uploads/photo.jpg').getDownloadURL();

// Download to file
await storage.ref('uploads/photo.jpg').writeToFile(File('/local/path.jpg'));

// List files
final result = await storage.ref('uploads/').listAll();
result.items.forEach((item) => print(item.name));
```

### Progress
```dart
final task = ref.putFile(file);
task.snapshotEvents.listen((event) {
  final pct = event.bytesTransferred / event.totalBytes * 100;
  print('${pct.toStringAsFixed(0)}%');
});
await task;
```

### FCM — Firebase Cloud Messaging
Push notification واقعی روی دستگاه.

### Setup
1. Firebase Console → Project settings → Cloud Messaging
2. برای Android: `google-services.json` + notification channel
3. برای iOS: APNs key + capability Push Notifications

### دریافت Permission و Token
```dart
import 'package:firebase_messaging/firebase_messaging.dart';

final messaging = FirebaseMessaging.instance;

// Request permission
await messaging.requestPermission();

// Get token
final token = await messaging.getToken();
print('FCM Token: $token'); // این را به سرور/Firestore بفرستید

// Listen to token refresh
messaging.onTokenRefresh.listen((newToken) {
  // token جدید را ذخیره کنید
});
```

### Foreground Messages
وقتی اپ باز است:
```dart
FirebaseMessaging.onMessage.listen((RemoteMessage message) {
  print('Got message: ${message.notification?.title}');
  // Local notification نشان دهید
});
```

### Background/Terminated
```dart
// top-level function — باید قبل از runApp تعریف شود
@pragma('vm:entry-point')
Future<void> _firebaseMessagingBackgroundHandler(RemoteMessage message) async {
  await Firebase.initializeApp();
  print('Background message: ${message.messageId}');
}

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp();
  FirebaseMessaging.onBackgroundMessage(_firebaseMessagingBackgroundHandler);
  runApp(MyApp());
}
```

### ارسال Notification
از Firebase Console → Messaging → New campaign → Send test message با token.

## خطاهای رایج
- فراموش کردن `WidgetsFlutterBinding.ensureInitialized()` برای background handler
- `getToken()` را بدون `requestPermission` صدا زدن → ممکن است null باشد
- ذخیرهٔ FCM token در Firestore بدون auth → هر کسی می‌تواند fake token بفرستد
- فرض کردن notification در foreground خودکار نشان داده می‌شود → باید local notification استفاده کنید

## کد این جلسه
`lib/main.dart` یک app با Storage upload + FCM token display می‌سازد.

## جمع‌بندی
- Storage برای فایل‌ها: `putFile`, `getDownloadURL`
- FCM برای push: `requestPermission`, `getToken`, `onMessage`
- Background handler باید top-level باشد
- Token را به سرور بفرستید تا بتواند notification بفرستد

**جلسه بعد:** جلسه ۱۱۶ — Remote Config و Crashlytics.
