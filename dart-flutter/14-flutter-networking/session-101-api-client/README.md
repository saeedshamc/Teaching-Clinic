# جلسه ۱۰۱ — ساخت API Client تمیز

## اهداف یادگیری
- جداسازی لایهٔ شبکه از UI (Service/Repository)
- طراحی `ApiClient` جنریک با typed endpoints
- مدیریت baseUrl، headers و auth به صورت متمرکز
- نوشتن endpointهای typed برای هر resource
- تست‌پذیری لایهٔ شبکه

## پیش‌نیازها
- جلسه‌های ۹۷–۱۰۰ (http, dio, JSON)
- جلسه‌های ۹۲–۹۳ (Repository, DI)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### چرا لایهٔ API جدا؟
اگر `dio.get('/users')` را داخل Widget بنویسید:
- تغییر baseUrl یعنی دست‌کاری همهٔ UI
- تست UI بدون شبکه ممکن نیست
- منطق تکراری (headers, error mapping) پخش می‌شود

راه‌حل: یک `ApiClient` برای HTTP خام و چند `*Api` برای هر resource.

### ساختار پیشنهادی
```
lib/
├── core/
│   └── network/
│       ├── api_client.dart      #dio wrapper + interceptors
│       └── api_exception.dart
├── features/
│   └── users/
│       ├── data/
│       │   ├── user_model.dart
│       │   └── users_api.dart   # endpointهای /users
│       └── presentation/...
└── main.dart
```

### ApiClient جنریک
```dart
class ApiClient {
  final Dio _dio;
  ApiClient(this._dio);

  Future<T> get<T>(String path,
      {Map<String, String>? query,
      T Function(dynamic)? decode}) async {
    final r = await _dio.get(path, queryParameters: query);
    return decode != null ? decode(r.data) : r.data as T;
  }

  Future<T> post<T>(String path, Object body,
      {T Function(dynamic)? decode}) async {
    final r = await _dio.post(path, data: body);
    return decode != null ? decode(r.data) : r.data as T;
  }
  // put, patch, delete مشابه
}
```

### Endpointهای typed per resource
```dart
class UsersApi {
  final ApiClient _client;
  UsersApi(this._client);

  Future<List<User>> list({int limit = 10}) =>
      _client.get('/users',
          query: {'_limit': '$limit'},
          decode: (d) => (d as List)
              .map((e) => User.fromJson(e as Map<String, dynamic>))
              .toList());

  Future<User> getById(int id) =>
      _client.get('/users/$id', decode: User.fromJson);

  Future<User> create(UserDraft draft) =>
      _client.post('/users', draft.toJson(), decode: User.fromJson);
}
```
حالا UI فقط `usersApi.list()` را صدا می‌زند — هیچ‌کدام از جزئیات HTTP خبر ندارد.

### مدیریت خطا در لایهٔ API
در `ApiClient` یک interceptor یا try/catch بگذارید که `DioException` را به `ApiException` تایپ‌شده تبدیل کند — UI فقط با یک نوع خطا کار دارد.

## خطاهای رایج
- قرار دادن JSON parsing در Widget → منطق را به API layer منتقل کنید
- ساخت `Dio`/`ApiClient` در هر بار build → یک بار در `main` یا DI container بسازید
- فراموش کردن baseUrl → همیشه در `BaseOptions` تنظیم کنید
- decode functions که `dynamic` را بدون cast می‌گیرند → nested listها را چک کنید

## کد این جلسه
`lib/main.dart` ساختار `ApiClient` + `UsersApi` + `PostsApi` را با یک صفحهٔ UI ساده نشان می‌دهد.

## جمع‌بندی
- لایهٔ API = مرز بین شبکه و UI
- هر resource یک کلاس `*Api` با endpointهای typed
- خطاها به یک نوع واحد تبدیل می‌شوند
- این ساختار با Repository (جلسه ۹۲) و DI (جلسه ۹۳) ترکیب می‌شود

**جلسه بعد:** جلسه ۱۰۲ — مدیریت خطا، timeout و retry.
