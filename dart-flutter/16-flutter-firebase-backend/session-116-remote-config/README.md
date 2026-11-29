# جلسه ۱۱۶ — Remote Config و Crashlytics

## اهداف یادگیری
- Firebase Remote Config: مقادیر راه‌دور، fetchAndActivate، real-time config
- استراتژی‌های feature flag و A/B testing
- Firebase Crashlytics: گزارش کرش، non-fatal errors، custom keys
- Firebase Analytics: لاگ رویدادها

## پیش‌نیازها
- جلسه‌های ۱۱۲–۱۱۵ (Firebase setup، Auth، Firestore، Storage/FCM)

## مدت زمان پیشنهادی
۵۵ دقیقه

## درس

### Firebase Remote Config
مقادیر پیکربندی را از Firebase Console به‌صورت real-time به اپ می‌رساند — بدون نیاز به release جدید.

### Setup
1. `firebase_remote_config` را در pubspec اضافه کنید
2. در Firebase Console → Remote Config مقادیر را تعریف کنید
3. `fetchAndActivate` را صدا بزنید

### کد پایه
```dart
final rc = FirebaseRemoteConfig.instance;

// تنظیم پیش‌فرض
await rc.setDefaults({
  'welcome_message': 'سلام به اپ ما خوش آمدید',
  'feature_new_ui': false,
  'max_upload_size_mb': 10,
});

// fetch و activate
await rc.fetchAndActivate();

// خواندن مقادیر
final msg = rc.getString('welcome_message');
final enabled = rc.getBool('feature_new_ui');
final maxSize = rc.getInt('max_upload_size_mb');
```

### fetch vs fetchAndActivate
- `fetch()`: مقادیر را دانلود می‌کند اما فعال نمی‌کند
- `activate()`: مقادیر fetched را فعال می‌کند
- `fetchAndActivate()`: هر دو را یکجا انجام می‌دهد

### Real-time Remote Config
```dart
rc.onConfigUpdated.listen((event) async {
  await rc.activate();
  // UI را با مقادیر جدید rebuild کنید
});
await rc.setConfigSettings(RemoteConfigSettings(
  fetchTimeout: const Duration(minutes: 1),
  minimumFetchInterval: const Duration(hours: 1),
));
```

### استراتژی‌ها
- **Feature flags:** `feature_new_ui` → `if (rc.getBool('feature_new_ui')) ...`
- **Kill switch:** اگر باگ در نسخهٔ جدید بود، `maintenance_mode: true` را فعال کنید
- **A/B testing:** دو گروه کاربر با مقادیر متفاوت، با Analytics مقایسه کنید

### Firebase Crashlytics
گزارش کرش‌های واقعی در production.

```dart
void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp();
  // فعال‌سازی Crashlytics
  FlutterError.onError = FirebaseCrashlytics.instance.recordFlutterFatalError;
  PlatformDispatcher.instance.onError = (error, stack) {
    FirebaseCrashlytics.instance.recordError(error, stack, fatal: true);
    return true;
  };
  runApp(MyApp());
}
```

### Non-fatal Errors
```dart
try {
  await riskyOperation();
} catch (e, st) {
  await FirebaseCrashlytics.instance.recordError(e, st, fatal: false);
}
```

### Custom Keys و Logs
```dart
FirebaseCrashlytics.instance.setCustomKey('user_id', uid);
FirebaseCrashlytics.instance.setCustomKey('screen', 'checkout');
FirebaseCrashlytics.instance.log('User reached checkout');
```

### Firebase Analytics
```dart
final analytics = FirebaseAnalytics.instance;

await analytics.logEvent(name: 'purchase', parameters: {
  'item_id': 'sku123',
  'price': 29.99,
});

await analytics.setUserId(id: userId);
await analytics.setUserProperty(name: 'plan', value: 'premium');
```

## خطاهای رایج
- فراموش کردن `setDefaults` → قبل از اولین fetch مقدار null است
- `fetchAndActivate` را در هر build صدا زدن → interval را رعایت کنید
- Crashlytics را فقط در debug غیرفعال می‌کنید → در release هم فعال بماند
- `recordError` را برای همهٔ خطاها صدا زدن → فقط خطاهای واقعی و مهم

## کد این جلسه
`lib/main.dart` یک اپ با Remote Config (feature flag + پیام خوش‌آمد) و دکمهٔ crash test می‌سازد.

## جمع‌بندی
- Remote Config: `setDefaults`, `fetchAndActivate`, `getString/getBool/getInt`
- Crashlytics: `recordFlutterFatalError`, `recordError`, `setCustomKey`
- Analytics: `logEvent`, `setUserId`
- Real-time config با `onConfigUpdated`

**جلسه بعد:** جلسه ۱۱۷ — Supabase به‌عنوان جایگزین Firebase.
