# پاسخ تمرین‌های پروژه ۱۷

## آسان

### ۱. Product lookup
```dart
final product = await db.query('products', where: 'barcode = ?', whereArgs: [barcode]);
```

### ۲. Low stock
```dart
if (product['quantity'] < product['min_stock']) {
  showAlert('Low stock: ${product['name']}');
}
```

## متوسط

### ۳. Stock movement
```dart
await db.insert('movements', {
  'product_id': id, 'type': 'in', 'qty': qty,
  'location': location, 'timestamp': DateTime.now().toIso8601String(),
});
```

### ۴. Geo-fence zones
```dart
// تعریف zones با lat/lng boundaries
// scan location → determine zone → auto-assign
```

## سخت

### ۵. Cycle count
```dart
// Scan all → collect barcodes → compare با expected list
// variance report
```

### ۶. Print label
```dart
// ESC/POS: text + barcode commands
// Bluetooth characteristic write
```
