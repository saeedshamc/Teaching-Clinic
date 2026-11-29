# پاسخ تمرین‌های جلسه ۳۰

## آسان
برنامه آماده است — اجرا کنید.

## متوسط
```dart
var found = inventory.find((p) => p.name == 'Laptop');
var expensive = inventory.search((p) => p.price > 100);
```

## سخت
```dart
// restock
void restock(Inventory<Product> inv, String name, int amount) {
  var p = inv.find((x) => x.name == name);
  if (p != null) p.stock += amount;
}

// discount
void discountAll(Inventory<Product> inv, double percent) {
  for (var p in inv.getAll()) {
    p.price *= (1 - percent / 100);
  }
}

// CSV export
void exportCsv(Inventory<Product> inv) {
  var sb = StringBuffer('name,price,stock,category\n');
  for (var p in inv.getAll()) {
    sb.writeln('${p.name},${p.price},${p.stock},${p.category.name}');
  }
  print(sb.toString());
}
```
