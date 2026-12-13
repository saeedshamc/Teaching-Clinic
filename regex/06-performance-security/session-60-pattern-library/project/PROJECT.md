# پروژهٔ جلسهٔ ۶۰ — کتابخانهٔ الگو با API و تست

یک کتابخانهٔ کوچک بساز که الگوهای پرکاربرد را در یک جا نگه دارد. هر الگو با نمونه و مستند همراه است و تست کتابخانه خودش را می‌سنجد.

## ساختار

```
project/
  PROJECT.md
  solution/
    book.js
    book.test.js
```

## API

```js
const { createBook } = require('./book');

const book = createBook();
book.add({
  id: 'pin',
  pattern: /^\d{4}$/,
  description: 'چهار رقم',
  good: ['1234'],
  bad: ['123'],
});

book.ids();                        // ['pin']
book.has('pin');                   // true
book.validate('pin', '1234');      // {ok:true, reason:''}
book.validate('pin', '12');        // {ok:false, reason:'format'}
book.health();                     // {total:1, ok:true, failing:[]}
book.docs();                       // جدول مارک‌داون
book.remove('pin');
```

## قاعده‌ها

1. `add` ورودی بی‌نمونه یا با شناسهٔ تکراری را رد کند و پیام روشن بدهد.
2. `add` الگویی را که نمونهٔ خودش را رد می‌کند نپذیرد.
3. `validate` روی شناسهٔ ناشناخته `unknown-pattern` و روی ورودی بلندتر از ۱۰۲۴ نویسه `too-long` بدهد.
4. `docs` فقط الگوهای سالم را در جدول بیاورد و ستون «نمونه» داشته باشد.
5. تست با `node --test` کامل پاس شود. حداقل ۸ تست بنویس.
6. هر الگو یک نمونهٔ مثبت و یک نمونهٔ منفی داشته باشد. هیچ `TODO` نگذار.

## معیار پذیرش

- `node --test` بدون خطا.
- `book.health()` روی کتابخانهٔ پیش‌فرض `ok:true` بدهد.
- الگوی نمونهٔ ایمیل `a@b..com` را رد کند.
