# جلسه ۱۳۴ — پروژهٔ capstone: Testing

## اهداف یادگیری
- ترکیب Unit + Widget + Mock tests در یک پروژهٔ واقعی
- Test coverage strategy
- CI-ready test suite
- مستندسازی تست‌ها

## پیش‌نیازها
- جلسات ۱۲۸–۱۳۳

## مدت زمان پیشنهادی
۹۰ دقیقه

## پروژه
یک اپ **Expense Tracker** بسازید با تست‌های کامل:

### Features
1. `Expense` model (id, title, amount, category, date)
2. `ExpenseRepository` (abstract + memory implementation)
3. `ExpenseService` (business logic)
4. `ExpenseListPage` (UI)
5. `AddExpensePage` (form)

### تست‌های مورد نیاز
- **Unit tests** برای `Expense` و `ExpenseService`
- **Widget tests** برای `ExpenseListPage` و `AddExpensePage`
- **Mock tests** برای `ExpenseRepository` با mocktail
- **Golden test** برای `ExpenseCard`

### ساختار
```
lib/
  main.dart
  models/expense.dart
  repositories/expense_repository.dart
  services/expense_service.dart
  pages/expense_list_page.dart
  pages/add_expense_page.dart
  widgets/expense_card.dart
test/
  unit/
    expense_test.dart
    expense_service_test.dart
  widget/
    expense_list_page_test.dart
    add_expense_page_test.dart
  mock/
    expense_service_mock_test.dart
  golden/
    expense_card_golden_test.dart
```

## کد مرجع
`lib/` و `test/` و `project/solution/` یک پیاده‌سازی کامل ارائه می‌دهند.

## Deliverables
- همهٔ تست‌ها pass
- `flutter test --coverage` coverage report
- README با توضیح test strategy

## جمع‌بندی
این جلسه تمام مباحث Testing را در یک پروژهٔ واقعی ترکیب می‌کند:
- Unit tests برای logic
- Widget tests برای UI
- Mock tests برای dependencies
- Golden tests برای visual regression

**جلسه بعد:** جلسه ۱۳۵ — Localization و فارسی.
