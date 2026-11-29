# پروژهٔ جلسه ۲۶ — Generic Cache

## صورت پروژه
یک `Cache<K,V>` generic بسازید:
- `put(key, value)` — ذخیره
- `get(key)` — بازیابی (null اگر نبود)
- `contains(key)` — بررسی وجود
- `remove(key)` — حذف
- `keys`/`values` — لیست کلیدها/مقادیر
- `clear()` — پاک کردن

نمونه:
```
Cache<String, int> cache = Cache();
cache.put('age', 30);
cache.get('age') → 30
cache.get('missing') → null
```

## پاسخ
`solution/main.dart`
