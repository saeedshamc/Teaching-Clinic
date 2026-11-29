# پروژهٔ جلسه ۲۴ — String Utilities با Extension

## صورت پروژه
یک سری extension برای String بسازید:
- `isEmail` → regex validation
- `isPhone` → phone validation
- `toSlug` → URL-friendly slug
- `mask` →hide middle characters (`ali@mail.com` → `a***@mail.com`)
- `truncate(int max)` → کوتاه کردن با `...`

نمونه:
```
'ali@mail.com'.isEmail → true
'Ali Rezaei'.toSlug → ali-rezaei
'1234567890'.isPhone → true
```

## پاسخ
`solution/main.dart`
