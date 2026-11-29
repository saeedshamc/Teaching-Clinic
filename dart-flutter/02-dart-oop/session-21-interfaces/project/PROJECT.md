# پروژهٔ جلسه ۲۱ — دستگاه‌های چندکاره

## صورت پروژه
یک سیستم دستگاه‌های چندکاره بسازید:
- `interface Printable` → `printDoc()`
- `interface Scannable` → `scan()`
- `interface Faxable` → `fax()`
- `Printer`, `Scanner`, `MultiFunctionDevice` (implements هر سه)
- تابع `doAll(Printable p)` که فقط print را صدا بزند

خروجی:
```
Printer printing doc1
MFD printing doc2
MFD scanning doc3
```

## پاسخ
`solution/main.dart`
