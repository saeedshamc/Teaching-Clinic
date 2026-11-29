# جلسه ۱۲۷ — پروژهٔ capstone: Performance & DevTools

## اهداف یادگیری
- ترکیب DevTools + بهینه‌سازی در یک اپ واقعی
- شناسایی bottleneck با Performance tab
- اعمال بهینه‌سازی‌ها و اندازه‌گیری بهبود
- مستندسازی performance report

## پیش‌نیازها
- جلسات ۱۲۵–۱۲۶

## مدت زمان پیشنهادی
۹۰ دقیقه

## پروژه
یک اپ **Product Catalog** با ۵۰۰ محصول بسازید که:

### Requirements
1. `ListView.builder` برای لیست محصولات
2. `const` برای widgetهای ثابت
3. `RepaintBoundary` برای هر product card
4. `ValueNotifier` برای search filter
5. `compute` برای sort کردن محصولات
6. Performance Overlay فعال
7. `debugPrint` برای lifecycle tracking

### Performance Metrics
- اندازه‌گیری frame time قبل و بعد از بهینه‌سازی
- تعداد rebuildها را با Rebuild Rainbow بشمارید
- Memory usage را در DevTools ببینید

## کد مرجع
`lib/main.dart` و `project/solution/main.dart` یک پیاده‌سازی کامل ارائه می‌دهند.

## Deliverables
- `lib/main.dart` با همهٔ بهینه‌سازی‌ها
- `PERFORMANCE.md` با گزارش: چه چیزی اندازه گرفتید، چه بهینه‌سازی‌هایی اعمال کردید، نتیجه
- Screenshot از Performance tab

## جمع‌بندی
این جلسه تمام مباحث Performance و DevTools را در یک پروژهٔ واقعی ترکیب می‌کند. مهم‌ترین lesson: **measure first, then optimize** — بدون DevTools حدس بزنید.

**جلسه بعد:** جلسه ۱۲۸ — Testing: Unit Tests.
