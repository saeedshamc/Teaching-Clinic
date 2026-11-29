# جلسه ۹۶ — مقدمه بر شبکه: HTTP، REST و JSON

## اهداف یادگیری
- HTTP چیست و چه اجزایی دارد (method, headers, body, status code)
- REST API و قراردادهای آن
- ساختار JSON و تبدیل آن به مدل‌های Dart
- آشنایی با Client-Server architecture در اپلیکیشن موبایل
- تفاوت synchronous و asynchronous در درخواست‌های شبکه

## پیش‌نیازها
- جلسه‌های ۳۱–۳۸ (Async/Streams)
- جلسه‌های ۹۰–۹۴ (معماری و Repository)

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### HTTP چیست؟
HTTP (HyperText Transfer Protocol) پروتکلی است برای تبادل داده بین کلاینت و سرور. هر درخواست (Request) این اجزا را دارد:

```
GET /users/42 HTTP/1.1        ← Method + Path + Version
Host: api.example.com         ← Headers
Authorization: Bearer xxx     ← Headers
                                ← Body (در POST/PUT)
```

### متدهای اصلی HTTP
| Method | کاربرد | Idempotent |
|---|---|---|
| GET | خواندن داده | بله |
| POST | ایجاد داده جدید | خیر |
| PUT | جایگزینی کامل | بله |
| PATCH | به‌روزرسانی جزئی | خیر |
| DELETE | حذف داده | بله |

### Status Codeها
- `2xx` موفق: `200 OK`, `201 Created`, `204 No Content`
- `3xx` ریدایرکت: `301`, `302`
- `4xx` خطای کلاینت: `400 Bad Request`, `401 Unauthorized`, `404 Not Found`, `429 Too Many Requests`
- `5xx` خطای سرور: `500`, `502`, `503`

### REST API
REST (Representational State Transfer) سبک معماری برای APIهای وب است. اصولش:
- Resourceها با URL مشخص می‌شوند: `/users`, `/products/5`
- متد HTTP معنای عملیات را می‌دهد
- داده‌ها معمولاً JSON هستند
- بدون State — هر درخواست مستقل است

مثال endpointها:
```
GET    /api/users          → لیست کاربران
GET    /api/users/42       → یک کاربر
POST   /api/users          → ساخت کاربر
PUT    /api/users/42       → ویرایش کامل
DELETE /api/users/42       → حذف
```

### JSON و تبدیل به Dart
JSON (JavaScript Object Notation) فرمت متنی داده است:

```json
{
  "id": 42,
  "name": "Ali",
  "active": true,
  "tags": ["flutter", "dart"]
}
```

در Dart با `dart:convert` پارس می‌شود:

```dart
import 'dart:convert';

final json = '{"id": 42, "name": "Ali"}';
final map = jsonDecode(json) as Map<String, dynamic>;
print(map['name']); // Ali
```

### چرا درخواست‌ها Asynchronous هستند؟
درخواست شبکه می‌تواند صدها میلی‌ثانیه طول بکشد. اگر synchronous باشد، UI فریز می‌شود. در Dart همه با `Future`/`async-await` انجام می‌شود:

```dart
Future<User> fetchUser() async {
  final response = await http.get(Uri.parse('https://api.example.com/users/1'));
  return User.fromJson(jsonDecode(response.body));
}
```

## خطای رایج و نکات
- **فراموش کردن await**: `Future` بدون `await` منتظر پاسخ نمی‌ماند.
- **assuming response.body is a Map**: همیشه `jsonDecode` می‌کند `dynamic` — با `as Map<String, dynamic>` cast کنید.
- **baseUrl اشتباه**: همیشه `/` آخر URL و ساختار path را چک کنید.
- **CORS در وب**: Flutter web به CORS سرور حساس است — برای تست از پلتفرم موبایل یا سرور بدون محدودیت استفاده کنید.
- همیشه timeout برای درخواست‌ها در نظر بگیرید.

## کد این جلسه
`lib/main.dart` یک اپ مفهومی است که ساختار JSON، endpointها و status codeها را نمایش می‌دهد و یک parse نمونه با `dart:convert` انجام می‌دهد — بدون نیاز به شبکه واقعی.

## جمع‌بندی
- HTTP = متد + URL + Headers + Body → Response با Status Code
- REST = قرارداد استفاده از HTTP برای API
- JSON با `dart:convert` به `Map` تبدیل و سپس به مدل typed تبدیل می‌شود
- همهٔ درخواست‌ها asynchronous هستند

**جلسه بعد:** جلسه ۹۷ — اولین درخواست HTTP واقعی با پکیج `http`.
