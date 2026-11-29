# جلسه ۲۵ — کالکشن‌های پیشرفته در Dart

## اهداف یادگیری
- `List` methods پیشرفته (`map`, `where`, `fold`, `reduce`)
- `Set` operations (`union`, `intersection`, `difference`)
- `Map` methods (`putIfAbsent`, `update`, `map`)
- `Queue` و `LinkedList` را بشناسید

## پیش‌نیازها
- جلسهٔ ۲۴

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### List functional methods
```dart
var nums = [1,2,3,4,5];
nums.map((e) => e * 2).toList();      // [2,4,6,8,10]
nums.where((e) => e.isEven).toList(); // [2,4]
nums.fold(0, (a,b) => a + b);          // 15
nums.reduce((a,b) => a + b);           // 15
nums.any((e) => e > 4);                // true
nums.every((e) => e > 0);              // true
nums.firstWhere((e) => e > 3);         // 4
```

### Set operations
```dart
var a = {1,2,3}, b = {3,4,5};
a.union(b);          // {1,2,3,4,5}
a.intersection(b);   // {3}
a.difference(b);     // {1,2}
```

### Map methods
```dart
var map = {'a': 1, 'b': 2};
map.putIfAbsent('c', () => 3);   // adds if missing
map.update('a', (v) => v + 10);  // a=11
map.map((k,v) => MapEntry(k, v*2));
```

## کد مهم

`src/main.dart` — همهٔ methods با مثال.

## خطاها
- `reduce` روی لیست خالی → error — `fold` امن‌تر
- `firstWhere` بدون orElse → error اگر پیدا نشود
- Set operations mutable نیستند — نتیجه جدید برمی‌گردانند

## جمع‌بندی
- `map/where/fold/reduce` برای List
- `union/intersection/difference` برای Set
- `putIfAbsent/update/map` برای Map
- `Queue` برای FIFO، `LinkedList` برای linked

**جلسهٔ بعد:** Generics.
