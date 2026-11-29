# جلسه ۸۹ — Capstone: Expense Tracker با Provider

## اهداف یادگیری
- ChangeNotifier برای complex state
- MultiProvider برای multiple concerns
- Selector برای selective rebuilds
- Async operations با state
- Form integration با state management
- Persistence-ready architecture

## پیش‌نیازها
- جلسه‌های ۸۱–۸۸

## مدت زمان پیشنهادی
۷۵ دقیقه

## درس

### Expense Tracker — Features
- Transaction list با categories
- Add/edit/delete transactions
- Monthly statistics
- Budget tracking
- Category filter
- Search transactions
- Theme toggle
- Data persistence (in-memory for demo)

### Architecture
```
ExpenseApp
├── ExpenseProvider (ChangeNotifier)
│   ├── transactions list
│   ├── categories
│   ├── budget
│   └── theme
├── HomePage (dashboard + stats)
├── TransactionsPage (list + filter)
├── AddTransactionPage (form)
└── SettingsPage (budget, theme)
```

## کد مهم

`lib/main.dart` — اپ کامل با Provider.

## جمع‌بندی
این capstone نشون می‌ده Provider برای medium-complexity apps کافیه.

**جلسهٔ بعد:** فاز ۶ ادامه — Clean Architecture.
