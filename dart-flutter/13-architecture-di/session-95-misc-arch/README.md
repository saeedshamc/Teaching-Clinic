# جلسه ۹۵ — معماری متفرقه: Micro-frontends, Modularization, Feature-first

## اهداف یادگیری
- Feature-first vs Layer-first structure
- Modularization برای large apps
- Micro-frontend concepts در Flutter
- App flavors و environments
- Code splitting و lazy loading
- Monorepo vs Polyrepo
- Architecture decision frameworks

## پیش‌نیازها
- جلسه‌های ۹۰–۹۴

## مدت زمان پیشنهادی
۵۵ دقیقه

## درس

### Feature-first Structure
```
lib/
├── features/
│   ├── auth/
│   │   ├── data/
│   │   ├── domain/
│   │   └── presentation/
│   ├── products/
│   │   ├── data/
│   │   ├── domain/
│   │   └── presentation/
│   └── cart/
│       ├── data/
│       ├── domain/
│       └── presentation/
├── core/
│   ├── network/
│   ├── storage/
│   └── utils/
└── main.dart
```

### vs Layer-first
- Layer-first: lib/data, lib/domain, lib/presentation
- Feature-first: lib/features/*/data, domain, presentation

### Modularization
- هر feature یک module مستقل
- Shared code در core/
- Loose coupling بین features

## کد مهم

`lib/main.dart` — دموی feature-first structure.

## جمع‌بندی
Feature-first برای large apps بهتر است — scalability و team ownership.

**جلسهٔ بعد:** فاز ۷ — Networking + Local Storage.
