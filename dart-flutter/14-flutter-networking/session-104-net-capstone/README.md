# جلسه ۱۰۴ — پروژهٔ شبکه (Capstone)

## اهداف یادگیری
- ترکیب همهٔ مفاهیم فاز ۷: HTTP، JSON، Dio، error handling، cache
- ساخت یک اپ واقعی کوچک end-to-end
- استفاده از Repository pattern با لایهٔ شبکه
- مدیریت state برای داده‌های async

## پیش‌نیازها
- جلسه‌های ۹۶–۱۰۳ (کل فاز شبکه)

## مدت زمان پیشنهادی
۷۵ دقیقه

## صورت پروژه
یک **News Reader** بسازید:
- لیست اخبار از `https://jsonplaceholder.typicode.com/posts?_limit=10` (یا هر API عمومی دیگر)
- هر خبر عنوان + خلاصه + دکمهٔ «خواندن» که جزئیات را نشان دهد
- کش محلی با TTL=10 دقیقه تا در حالت آفلاین هم کار کند
- حالت‌های loading / error / empty / success
- دکمهٔ refresh

## معماری مورد انتظار
```
lib/
├── main.dart                  # UI + state
├── models/
│   └── article.dart           # Article با fromJson/toJson
├── network/
│   ├── api_client.dart        # Dio wrapper + error mapping
│   └── cache.dart             # SharedPreferences cache
└── data/
    └── article_repository.dart # ترکیب api + cache
```

## چک‌لیست
- [ ] `Article` مدل با `fromJson`
- [ ] `ApiClient` با `DioException` → `ApiException` mapping
- [ ] `Cache` با TTL
- [ ] `ArticleRepository` که اول شبکه، بعد کش
- [ ] UI با `FutureBuilder` یا `setState`
- [ ] دکمهٔ refresh که کش را پاک می‌کند
- [ ] پیام خطای فارسی

## جمع‌بندی فاز ۷ (بخش اول)
تا اینجا یاد گرفتید:
- HTTP/REST/JSON fundamentals
- `http` و `Dio` با interceptor
- JSON serialization
- API client لایه‌ای
- error handling با retry و circuit breaker
- cache و offline

**جلسه بعد:** جلسه ۱۰۵ — شبکه متفرقه (GraphQL، WebSocket، upload).
