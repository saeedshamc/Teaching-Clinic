# جلسه ۳۸ — Capstone: سیستم پردازش دادهٔ Async

## اهداف یادگیری
- ترکیب Future، Stream، Isolate در یک سیستم واقعی
- طراحی pipeline برای پردازش داده
- error handling در سطح سیستم
- progress reporting با Stream

## پیش‌نیازها
- جلسه‌های ۳۱–۳۷ (کل پوشهٔ async)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

این capstone همهٔ مفاهیم async را ترکیب می‌کند:

### معماری
```
DataSource → Processor (isolate) → Transformer → Output
                ↓
           ProgressStream (broadcast)
```

### کامپوننت‌ها
1. `DataSource` — تولید داده (mock)
2. `DataProcessor` — پردازش در isolate
3. `ProgressReporter` — Stream برای progress
4. `ErrorHandler` — مدیریت خطا
5. `Pipeline` — orchestration

### کد مهم

`src/main.dart` — pipeline کامل با progress و error handling.

## جمع‌بندی
- Future برای one-shot operations
- Stream برای progress/events
- Isolate برای CPU-bound work
- Error handling در هر لایه

**جلسهٔ بعد:** Records در Dart 3.
