# پاسخ پروژهٔ Inventory Management

```dart
// DB schema
CREATE TABLE products (id INTEGER PRIMARY KEY, barcode TEXT UNIQUE, name TEXT, qty INTEGER, min_stock INTEGER, location TEXT);
CREATE TABLE movements (id INTEGER PRIMARY KEY, product_id INTEGER, type TEXT, qty INTEGER, timestamp TEXT, lat REAL, lng REAL);
// Scan → lookup → update qty → log movement with geo-tag
```
