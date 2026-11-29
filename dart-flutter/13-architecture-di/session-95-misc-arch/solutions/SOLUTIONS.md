# پاسخ تمرین‌های جلسه ۹۵

## آسان
```dart
// Feature-first structure
lib/
├── features/
│   ├── auth/ (data, domain, presentation)
│   ├── products/ (data, domain, presentation)
│   └── cart/ (data, domain, presentation)
├── core/ (network, storage, utils)
└── main.dart
```

## متوسط
```dart
// Modularization — separate packages
// packages/
//   auth/
//   products/
//   core/
// apps/
//   main_app/

// Flavors
flutter build apk --flavor dev -t lib/main_dev.dart
flutter build apk --flavor prod -t lib/main_prod.dart
```

## سخت
```dart
// Micro-frontend — dynamic module loading
// Each feature is a separate module loaded at runtime
// Requires custom router and module loader

// Monorepo — melos or very_good_cli
melos bootstrap
melos run test
```
