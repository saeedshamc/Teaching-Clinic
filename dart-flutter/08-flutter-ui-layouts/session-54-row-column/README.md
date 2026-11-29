# جلسه ۵۴ — Row و Column: Layoutهای پایه در Flutter

## اهداف یادگیری
- `Row` و `Column` — چیدمان افقی و عمودی
- `mainAxisAlignment` و `crossAxisAlignment`
- `Expanded` و `Flexible` برای flex layout
- `Spacer` و `SizedBox` برای spacing
- محدودیت‌های Row/Column (unbounded errors)

## پیش‌نیازها
- جلسات ۴۸–۵۳

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Row — افقی
```dart
Row(
  children: [
    Icon(Icons.person),
    SizedBox(width: 8),
    Text('Ali'),
    Spacer(),          // فضای باقی‌مانده را پر می‌کند
    Icon(Icons.settings),
  ],
)
```

### Column — عمودی
```dart
Column(
  mainAxisAlignment: MainAxisAlignment.center, // عمودی
  crossAxisAlignment: CrossAxisAlignment.start, // افقی
  children: [
    Text('Title'),
    Text('Subtitle'),
    ElevatedButton(onPressed: () {}, child: Text('Action')),
  ],
)
```

### Alignment options
```dart
// MainAxis (جهت Row/Column)
MainAxisAlignment.start | .end | .center | .spaceBetween | .spaceAround | .spaceEvenly

// CrossAxis (عمود بر جهت)
CrossAxisAlignment.start | .end | .center | .stretch | .baseline
```

### Expanded و Flexible
```dart
Row(
  children: [
    Expanded(flex: 2, child: Container(color: Colors.red)),   // 2/3 فضا
    Expanded(flex: 1, child: Container(color: Colors.blue)),  // 1/3 فضا
  ],
)

// Flexible — child می‌تواند کوچک‌تر از allocated space باشد
Flexible(child: Text('Short'))
```

### Spacer و SizedBox
```dart
Spacer()              // Expanded خالی — فضای باقی‌مانده
SizedBox(height: 16)  // فاصلهٔ ثابت عمودی
SizedBox(width: 8)    // فاصلهٔ ثابت افقی
```

### محدودیت‌های رایج
- `Row` داخل `Row` بدون `Expanded` → overflow
- `Column` داخل `Column` بدون `Expanded` → unbounded height error
- `ListView` داخل `Column` بدون `Expanded` → unbounded height

## کد مهم

`lib/main.dart` — playground با همهٔ features.

## خطاهای رایج
- `RenderFlex overflowed` → widgetها از فضای Row/Column بزرگ‌ترند
- `Vertical viewport was given unbounded height` → ListView در Column بدون Expanded
- فراموش کردن `crossAxisAlignment` → alignment پیش‌فرض center

## جمع‌بندی
- Row برای افقی، Column برای عمودی
- mainAxis = جهت، crossAxis = عمود
- Expanded/Flexible برای flex، Spacer برای space
- Overflow errors یعنی constraint violation

**جلسهٔ بعد:** Stack و Flex.
