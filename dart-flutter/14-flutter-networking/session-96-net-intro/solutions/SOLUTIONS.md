# پاسخ تمرین‌های جلسه ۹۶

## آسان

### ۱. مدل Product
```dart
class Product {
  final int id;
  final String title;
  final double price;
  final bool inStock;

  Product({required this.id, required this.title,
      required this.price, required this.inStock});

  factory Product.fromJson(Map<String, dynamic> json) => Product(
    id: json['id'] as int,
    title: json['title'] as String,
    price: (json['price'] as num).toDouble(),
    inStock: json['inStock'] as bool,
  );

  Map<String, dynamic> toJson() =>
      {'id': id, 'title': title, 'price': price, 'inStock': inStock};
}
```
نکته: `price` ممکن است در JSON به صورت `int` یا `double` بیاید، پس `(json['price'] as num).toDouble()` امن است.

### ۲. تبدیل آرایهٔ JSON
```dart
final raw = '''
[{"id":1,"name":"A","email":"a@x.com","active":true,"tags":[]},
 {"id":2,"name":"B","email":"b@x.com","active":false,"tags":["x"]}]
''';
final list = (jsonDecode(raw) as List)
    .map((e) => ApiUser.fromJson(e as Map<String, dynamic>))
    .toList();
```

## متوسط

### ۳. Endpointها
- گرفتن لیست پست‌ها: `GET /posts`
- ساخت کامنت: `POST /posts/5/comments` با body شامل `{"text": "..."}`
- حذف سبد خرید: `DELETE /carts/9`

### ۴. Status codeها
- نام کاربری تکراری → `409 Conflict` (یا `422`)
- توکن منقضی → `401 Unauthorized` یا `403 Forbidden`
- سرور داون → `503 Service Unavailable` یا `502`

## سخت

### ۵. parseUsers با خطای کنترل‌شده
```dart
List<ApiUser> parseUsers(String body) {
  try {
    final decoded = jsonDecode(body);
    if (decoded is! List) {
      throw const FormatException('Expected a JSON array');
    }
    return decoded
        .map((e) => ApiUser.fromJson(e as Map<String, dynamic>))
        .toList();
  } on FormatException {
    rethrow;
  } catch (e) {
    throw FormatException('Invalid users payload: $e');
  }
}
```

### ۶. طراحی endpoint پست‌های کاربر
```
GET    /users/42/posts     → پست‌های کاربر ۴۲
POST   /users/42/posts     → ساخت پست برای کاربر ۴۲
GET    /users/42/posts/7   → یک پست خاص از آن کاربر
DELETE /users/42/posts/7   → حذف آن پست
```
نکته: منبع تودرتو در URL هم قابل قبول است و هم می‌توان از `/posts?userId=42` استفاده کرد — هر دو REST هستند.
