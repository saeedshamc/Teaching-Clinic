# جلسه ۵۵ — مرور OOP و Anti-patterns

## اهداف یادگیری
- مرور کامل metatables و OOP
- anti-patterns رایج
- best practices
- capstone نهایی فاز ۳

## پیش‌نیازها
- جلسه‌های ۳۶ تا ۵۴

## Anti-patterns

| Anti-pattern | مشکل | راه‌حل |
|---|---|---|
| God object | کلاس خیلی بزرگ | SRP، composition |
| Diamond inheritance | ابهام در MRO | mixin یا composition |
| Tight coupling | وابستگی مستقیم | DI، interfaces |
| Premature abstraction | abstraction زودهنگام | YAGNI |

## Best Practices

- از `__index` برای inheritance استفاده کنید
- `__newindex` برای validation
- closures برای encapsulation
- composition بر inheritance ترجیح دارد

## کد این جلسه

`code/main.lua` anti-patterns و best practices را مقایسه می‌کند.
`project/solution/review_project.lua` capstone نهایی است.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
