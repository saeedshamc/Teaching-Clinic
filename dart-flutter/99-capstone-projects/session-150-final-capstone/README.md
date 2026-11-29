# جلسه ۱۵۰ — پروژه‌های نهایی جامع (Capstone)

## اهداف یادگیری
- ترکیب همهٔ مهارت‌های دوره در یک پروژه
- Mobile app + Backend integration
- Multiplatform deployment
- Production-ready code

## پیش‌نیازها
- همهٔ جلسات قبلی

## مدت زمان پیشنهادی
۱۲ ساعت (۳ پروژه)

## پروژه‌ها

این جلسه شامل **سه پروژهٔ نهایی** است که هر کدام یک جنبهٔ مختلف از مهارت‌های شما را تست می‌کنند:

---

## پروژه ۱: Mobile App — Clinic Management

یک اپ موبایل کامل برای مدیریت کلینیک با:
- State management (Provider/Riverpod)
- Navigation (go_router)
- Local storage (sqflite)
- HTTP API integration
- Forms و validation
- i18n (فارسی/انگلیسی)
- Dark mode
- Widget tests

**ساختار:**
```
project-1-mobile/
├── lib/
│   ├── main.dart
│   ├── app.dart
│   ├── models/
│   ├── screens/
│   ├── widgets/
│   └── services/
└── test/
```

---

## پروژه ۲: Multiplatform — Dashboard

یک داشبورد که روی Web/Desktop/Mobile کار می‌کند:
- Adaptive UI
- `kIsWeb` و `defaultTargetPlatform`
- Responsive layouts
- Platform-specific features
- `flutter_test` برای همهٔ screen sizes

**ساختار:**
```
project-2-multiplatform/
├── lib/
│   ├── main.dart
│   ├── screens/
│   ├── widgets/
│   └── utils/
└── test/
```

---

## پروژه ۳: App + Backend — Full Stack

یک اپ Flutter + سرور Dart:
- Flutter frontend (همان پروژه ۱ یا ۲)
- Dart shelf backend (از جلسه ۱۴۹)
- REST API integration
- Authentication
- Real-time updates (WebSocket اختیاری)

**ساختار:**
```
project-3-fullstack/
├── app/          # Flutter app
│   ├── lib/
│   └── test/
└── server/       # Dart shelf
    ├── lib/
    └── test/
```

---

## کد مرجع
`lib/main.dart` یک اپ Flutter ساده است که می‌توانید به‌عنوان پایه استفاده کنید.
`project/solution/` شامل راهنمای هر پروژه است.

## Deliverables
- هر سه پروژهٔ کامل
- README برای هر پروژه
- Tests برای هر پروژه
- `flutter analyze` و `dart analyze` بدون خطا

**تبریک! شما دورهٔ کامل Dart و Flutter را تمام کردید.**
