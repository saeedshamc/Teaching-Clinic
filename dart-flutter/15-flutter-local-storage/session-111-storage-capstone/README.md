# جلسه ۱۱۱ — پروژهٔ ذخیره‌سازی (Capstone)

## اهداف یادگیری
- ترکیب همهٔ روش‌های ذخیره‌سازی در یک اپ واقعی
- انتخاب درست ابزار برای هر نوع داده
- لایه‌بندی persistence (secure → settings → data)
- مدیریت lifecycle و migration

## پیش‌نیازها
- جلسه‌های ۱۰۶–۱۱۰ (کل فاز ذخیره‌سازی)

## مدت زمان پیشنهادی
۷۵ دقیقه

## صورت پروژه
یک **Personal Journal** بسازید که:

### داده‌ها
- **Journal entries** (title, body, mood, tags, date) → Hive
- **User settings** (theme, font size, reminder time) → shared_preferences
- **Auth token** (fake login) → flutter_secure_storage

### ویژگی‌ها
- Login screen (fake auth با token در secure_storage)
- بعد از login، لیست یادداشت‌ها با Hive
- Add/edit/delete entry
- Settings page با theme toggle و font size
- mood selector (😊/😐/😢) به صورت enum
- جستجو در عنوان و body
- در صورت logout، همه چیز پاک شود به جز settings

## معماری
```
lib/
├── main.dart
├── models/
│   ├── journal_entry.dart      # + Hive TypeAdapter
│   └── mood.dart               # enum
├── storage/
│   ├── auth_storage.dart       # secure_storage
│   ├── settings_storage.dart   # shared_preferences
│   └── journal_storage.dart    # Hive box
└── pages/
    ├── login_page.dart
    ├── home_page.dart
    └── settings_page.dart
```

## چک‌لیست
- [ ] `Hive.initFlutter()` + `registerAdapter` در main
- [ ] `JournalEntry` با TypeAdapter
- [ ] `AuthStorage` با token + expiry
- [ ] `SettingsStorage` با theme/fontSize
- [ ] Login → Home flow
- [ ] CRUD روی Hive box
- [ ] Settings page که prefs را ذخیره کند
- [ ] Logout که token را پاک کند ولی settings بماند

## جمع‌بندی فاز ۷
تا اینجا یاد گرفتید:
- HTTP/REST/JSON + http/dio
- error handling با retry/circuit breaker
- cache و offline
- shared_preferences برای settings
- sqflite/Drift برای relational
- Hive برای NoSQL
- secure_storage برای secrets

**فاز بعدی — فاز ۸: Firebase + Native + Performance (جلسات ۱۱۲–۱۲۷)**
