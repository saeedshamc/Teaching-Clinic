# پروژهٔ جلسه ۳۵ — Resilient API Client

## صورت پروژه
یک API client بسازید که:
- `fetchUser(id)` — GET request (mock با Future.delayed)
- `fetchPosts(userId)` — GET request
- `fetchAll(userId)` — هر دو را parallel با `Future.wait`
- اگر یکی fail شود، دیگری را برگرداند
- retry logic: ۳ بار retry با exponential backoff
- `ApiException` class برای custom errors

نمونه:
```
User: Ali (id: 1)
Posts: 3 posts
One request failed after retries: timeout
```

## پاسخ
`solution/main.dart`
