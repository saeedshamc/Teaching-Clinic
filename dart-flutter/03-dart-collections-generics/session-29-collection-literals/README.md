# جلسه ۲۹ — Collection Literals پیشرفته در Dart

## اهداف یادگیری
- `if`/`for` داخل collection literals
- spread operator `...` و null-aware `...?`
- collection elements با condition

## پیش‌نیازها
- جلسهٔ ۲۸

## مدت زمان پیشنهادی
۴۵ دقیقه

## درس

### collection if
```dart
var list = [
  'apple',
  if (isHungry) 'snack',
  'banana',
];
```

### collection for
```dart
var squares = [for (var i in 1..5) i * i];   // [1,4,9,16,25]
var evens = [for (var i in nums) if (i.isEven) i];
```

### spread operator
```dart
var list1 = [1, 2, 3];
var list2 = [0, ...list1, 4];   // [0,1,2,3,4]
var combined = [...set1, ...set2];
```

### null-aware spread
```dart
List<int>? maybeList;
var result = [...?maybeList, 4, 5];   // اگر null → فقط [4,5]
```

### map literal
```dart
var map = {
  for (var i in 1..5) 'key$i': i * i,
  if (condition) 'extra': 99,
};
```

## کد مهم

`src/main.dart` — همهٔ الگوها با مثال.

## خطاها
- `...` روی null → error — `...?` برای null-aware
- `for` داخل collection فقط element تولید می‌کند نه index
- spread روی non-iterable → error

## جمع‌بندی
- `if`/`for` داخل `[]`, `{}`, `<>`
- `...` برای spread، `...?` برای null-aware
- collection literals برای declarative ساخت

**جلسهٔ بعد:** پروژهٔ capstone کالکشن‌ها.
