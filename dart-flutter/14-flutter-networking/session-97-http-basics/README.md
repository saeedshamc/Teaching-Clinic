# جلسه ۹۷ — اولین درخواست HTTP واقعی

## اهداف یادگیری
- نصب و استفاده از پکیج `http`
- ساخت `Uri` و ارسال GET request
- خواندن `Response` (statusCode, body, headers)
- مدیریت وضعیت‌های loading/error/success در UI
- استفاده از `FutureBuilder` برای درخواست asynchronous

## پیش‌نیازها
- جلسه ۹۶ (مفاهیم HTTP/REST/JSON)
- جلسه‌های ۳۱–۳۸ (Futures)

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### نصب پکیج http
```yaml
dependencies:
  http: ^1.2.2
```
سپس `flutter pub get`.

### ارسال GET request
```dart
import 'package:http/http.dart' as http;
import 'dart:convert';

Future<List<User>> fetchUsers() async {
  final uri = Uri.parse('https://jsonplaceholder.typicode.com/users');
  final response = await http.get(uri);

  if (response.statusCode == 200) {
    final List data = jsonDecode(response.body);
    return data.map((e) => User.fromJson(e)).toList();
  } else {
    throw Exception('Failed: ${response.statusCode}');
  }
}
```

### اجزای Response
- `statusCode` — کد وضعیت (200, 404, ...)
- `body` — بدنهٔ پاسخ به صورت String
- `headers` — هدرهای پاسخ
- `reasonPhrase` — توضیح status

### بررسی status code همیشه لازم است
`http.get` فقط وقتی throw می‌کند که خودِ اتصال شکست بخورد (مثل اینترنت قطع). پاسخ 404 یا 500 به صورت عادی برمی‌گردد — پس خودتان باید `statusCode` را چک کنید.

### نمایش در UI با FutureBuilder
```dart
FutureBuilder<List<User>>(
  future: fetchUsers(),
  builder: (context, snapshot) {
    if (snapshot.connectionState == ConnectionState.waiting) {
      return const CircularProgressIndicator();
    }
    if (snapshot.hasError) {
      return Text('Error: ${snapshot.error}');
    }
    final users = snapshot.data!;
    return ListView.builder(
      itemCount: users.length,
      itemBuilder: (_, i) => ListTile(title: Text(users[i].name)),
    );
  },
)
```

### نکتهٔ مهم دربارهٔ FutureBuilder
آرگومان `future:` را داخل `build` نسازید — هر بار build یک Future جدید می‌سازد و حلقهٔ بی‌نهایت request می‌زنید. یا در `initState`/`State` نگه دارید یا از state management استفاده کنید.

## خطاهای رایج
- ساخت URL با string concatenation به جای `Uri.parse` → از `Uri` استفاده کنید
- فراموش کردن چک `statusCode`
- `jsonDecode(response.body)` بدون cast به `List`/`Map`
- `future:` داخل build → درخواست تکراری
- روی Flutter web ممکن است CORS محدودیت بگذارد — برای تست از endpointهای باز مثل jsonplaceholder استفاده کنید

## کد این جلسه
`lib/main.dart` کاربران jsonplaceholder را fetch کرده و در ListView نمایش می‌دهد — با وضعیت loading و error.

## جمع‌بندی
- `http.get(Uri)` → `Future<Response>`
- همیشه `statusCode` را چک کنید
- `FutureBuilder` برای UI، ولی future را بیرون از build بسازید

**جلسه بعد:** جلسه ۹۸ — http package به صورت عمیق: POST/PUT/DELETE، headers، و الگوهای پیشرفته‌تر.
