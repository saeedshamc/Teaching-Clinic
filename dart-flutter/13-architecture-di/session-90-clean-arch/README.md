# جلسه ۹۰ — Clean Architecture

## اهداف یادگیری
- لایه‌های Clean Architecture (Domain, Data, Presentation)
- Dependency Rule — inward dependencies only
- Entities و Use Cases
- Repository pattern
- Data sources (remote, local)
- Presentation layer با state management
- Testability

## پیش‌نیازها
- جلسه‌های ۴۸–۸۹

## مدت زمان پیشنهادی
۷۰ دقیقه

## درس

### لایه‌ها
```
Presentation (UI)
    ↓ depends on
Domain (Business Logic)
    ↑ implements
Data (Repositories, DataSources)
```

### Domain Layer
- **Entities**: business objects (User, Product)
- **Use Cases**: business logic (GetUser, CreateOrder)
- **Repository Interfaces**: abstract contracts

### Data Layer
- **Repositories**: implement domain interfaces
- **Data Sources**: remote (API) و local (DB, cache)

### Presentation Layer
- **Pages/Widgets**: UI
- **State Management**: Provider/Bloc/Riverpod
- **ViewModels**: presentation logic

## کد مهم

`lib/` — ساختار کامل با domain/, data/, presentation/.

## Legacy note
Clean Architecture هنوز gold standard است برای large apps — اما برای small apps overkill است.

## خطاهای رایج
- Domain layer وابسته به Flutter/Data → نقض Dependency Rule
- Entities در Data layer → باید در Domain باشند
- Use Cases بدون interface → hard to test

## جمع‌بندی
Clean Architecture برای maintainability و testability — مخصوصاً برای large teams.

**جلسهٔ بعد:** MVVM.
