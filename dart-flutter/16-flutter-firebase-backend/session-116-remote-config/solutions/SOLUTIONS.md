# پاسخ تمرین‌های جلسه ۱۱۶

## آسان

### ۱. double RemoteConfigValue
```dart
await _rc.setDefaults({'price_multiplier': 1.0});
await _rc.fetchAndActivate();
final multiplier = _rc.getDouble('price_multiplier');
```

### ۲. setCustomKey
```dart
FirebaseCrashlytics.instance.setCustomKey('user_id', currentUser.uid);
FirebaseCrashlytics.instance.setCustomKey('app_version', '1.0.0');
```

## متوسط

### ۳. Real-time update
```dart
_rc.onConfigUpdated.listen((event) async {
  await _rc.activate();
  setState(() {
    _welcomeMessage = _rc.getString('welcome_message');
  });
});
```

### ۴. Development settings
```dart
await _rc.setConfigSettings(RemoteConfigSettings(
  fetchTimeout: const Duration(seconds: 10),
  minimumFetchInterval: Duration.zero, // هر بار fetch
));
```

## سخت

### ۵. Feature flag page
```dart
Widget build(BuildContext context) {
  final showNewPage = _rc.getBool('feature_new_page');
  return showNewPage ? const NewFeaturePage() : const OldFeaturePage();
}
```

### ۶. Non-fatal errors
```dart
try {
  await api.fetchData();
} catch (e, st) {
  await FirebaseCrashlytics.instance.recordError(
    e, st,
    fatal: false,
    reason: 'API fetch failed',
  );
  // UI fallback
}
```

### ۷. A/B test
```dart
// Remote Config: welcome_message = "A" یا "B"
await _analytics.logEvent(name: 'welcome_shown', parameters: {
  'variant': _rc.getString('welcome_message'),
});
// در Firebase Console → A/B Testing مقایسه کنید
```
