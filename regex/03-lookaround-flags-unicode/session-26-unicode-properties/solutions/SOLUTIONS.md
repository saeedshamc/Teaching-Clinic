# پاسخ‌های جلسهٔ ۲۶

کد: [`solutions.js`](solutions.js) و [`solutions.py`](solutions.py).

Python `re` از `\p{...}` پشتیبانی نمی‌کند. پاسخ‌های Python با `[^\W\d_]` و بازهٔ
code point نوشته شده‌اند و همان نتیجه را می‌دهند.

## ۱ — فقط حروف

```js
const onlyLetters = (t) => String(t ?? '').replace(/[^\p{L}]/gu, '');
onlyLetters('a1ب!');   // 'aب'
```

```python
def only_letters(text):
    return re.sub(r"[\W\d_]", "", str(text or ""))
```

`[\W\d_]` هر چیزی جز حرف را حذف می‌کند: غیرواژه، رقم و `_`.

## ۲ — فقط رقم‌ها

```js
const onlyDigits = (t) => String(t ?? '').replace(/[^\p{Nd}]/gu, '');
onlyDigits('a1۲!');   // '1۲'
```

در Python `\d` همین کار را می‌کند، چون رقم‌های فارسی را هم شامل می‌شود.

## ۳ — شمارش حروف فارسی

```js
const countPersianLetters = (t) => (String(t ?? '').match(/[\u0600-\u06FF]/gu) || []).length;
countPersianLetters('سلام 123');   // 4
```

## ۴ — ایموجی

```js
const isEmojiOnly = (t) => /^\p{Extended_Pictographic}+$/u.test(String(t ?? ''));
isEmojiOnly('😀🎉');   // true
```

در Python بازهٔ `\U0001F300-\U0001FAFF` همان ایموجی‌های رایج را می‌گیرد.

## ۵ — نام کاربری یونیکد

```js
const isValidUsername = (t) => /^[\p{L}\p{Nd}_]{3,16}$/u.test(String(t ?? ''));
isValidUsername('کاربر_۱');   // true
```

`\p{Nd}` رقم فارسی را هم قبول می‌کند، پس `'کاربر_۱'` معتبر است.

## ۶ — جدا کردن واژه‌ها

```js
const splitWords = (t) => String(t ?? '').match(/[\p{L}\p{Nd}]+/gu) || [];
splitWords('سلام، دنیا!');   // ['سلام', 'دنیا']
```

## ۷ — حرف بزرگ

```js
const hasUppercase = (t) => /\p{Lu}/u.test(String(t ?? ''));
hasUppercase('abcÄ');   // true
```

`Lu` حرف بزرگ هر خط نوشتاری است، نه فقط `A-Z`.

## ۸ — نرمال‌سازی ارقام

```js
const asciiDigits = (t) => [...String(t ?? '')]
  .map((ch) => ...)   // نگاشت ۰-۹ و ٠-٩ به 0-9
  .join('');
asciiDigits('۱۲3');   // '123'
```

این کار با regex انجام نمی‌شود؛ `replace` با تابع یا جدول نگاشت لازم است.
`\p{Nd}` فقط «رقم است» را می‌گوید، نه «کدام رقم».

## اجرای تست‌ها

```
cd solutions && node --test
cd solutions && py -3 -m pytest -q
```
