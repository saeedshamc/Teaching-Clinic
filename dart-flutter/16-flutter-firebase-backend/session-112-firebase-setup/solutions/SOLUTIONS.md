# پاسخ تمرین‌های جلسه ۱۱۲

## آسان

### ۱. اجرای flutterfire configure
```bash
cd your_flutter_project
flutterfire configure
```
این دستور `lib/firebase_options.dart` را تولید می‌کند که شامل `apiKey`, `projectId`, `appId` برای هر پلتفرم است.

### ۲. چاپ options
```dart
void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp(options: DefaultFirebaseOptions.currentPlatform);
  print(Firebase.app().options.projectId);
  print(Firebase.app().options.appId);
  runApp(MyApp());
}
```

## متوسط

### ۳. google-services.json
- فایل را در `android/app/google-services.json` بگذارید
- در `android/build.gradle` (project level): `classpath 'com.google.gms:google-services:4.4.2'`
- در `android/app/build.gradle`: `apply plugin: 'com.google.gms.google-services'`

### ۴. iOS plist
- `GoogleService-Info.plist` را در Xcode به `Runner` target اضافه کنید
- یا در `ios/Runner/GoogleService-Info.plist` بگذارید و در Xcode به پروژه اضافه کنید

## سخت

### ۵. چند محیط
```bash
# dev
flutterfire configure --project=myapp-dev
# prod
flutterfire configure --project=myapp-prod
```
یا از `--out` برای فایل‌های جدا استفاده کنید و در کد بر اساس `kReleaseMode` انتخاب کنید.

### ۶. چند پلتفرم
`flutterfire configure` به‌صورت خودکار برای android, ios, web, windows, macos, linux تنظیمات تولید می‌کند. هر کدام `FirebaseOptions` جداگانه دارند.
