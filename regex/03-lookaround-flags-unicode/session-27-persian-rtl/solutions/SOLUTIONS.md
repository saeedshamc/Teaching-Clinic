# پاسخ‌های جلسهٔ ۲۷

کد: [`solutions.js`](solutions.js) و [`solutions.py`](solutions.py).

## ۱ — شمارش نیم‌فاصله

```js
const countZwnj = (t) => (String(t ?? '').match(/\u200c/g) || []).length;
countZwnj('می\u200cخواهم');   // 1
```

`\u200c` را در رجکس می‌نویسیم، نه فاصله.

## ۲ — حذف اعراب

```js
const removeHarakat = (t) => String(t ?? '').replace(/[\u064B-\u0652]/g, '');
removeHarakat('مُحَمَّد');   // 'محمد'
```

## ۳ — یکسان‌سازی ی و ک

```js
const normalizeYehKaf = (t) =>
  String(t ?? '').replace(/ي/g, 'ی').replace(/ك/g, 'ک');
normalizeYehKaf('يكي');   // 'یکی'
```

## ۴ — ارقام به لاتین

```js
const toAsciiDigits = (t) => [...String(t ?? '')].map(...).join('');
toAsciiDigits('۱۲٣');   // '123'
```

`\p{Nd}` فقط می‌گوید «رقم است»؛ برای تبدیل باید جدول نگاشت داشت.

## ۵ — حذف نشانهٔ جهت

```js
const removeBidi = (t) => String(t ?? '').replace(/[\u200E\u200F\u202A-\u202E]/g, '');
removeBidi('\u200Fمتن\u200E');   // 'متن'
```

## ۶ — شمارش واژه

```js
const wordCount = (t) => (String(t ?? '').trim().match(/\S+/g) || []).length;
wordCount('می\u200cخواهم بروم');   // 2
```

نیم‌فاصله `\s` نیست، پس واژه را جدا نمی‌کند.

## ۷ — حذف کشیده

```js
const removeTatweel = (t) => String(t ?? '').replace(/\u0640/g, '');
removeTatweel('ســـلام');   // 'سلام'
```

## ۸ — واژهٔ فارسی

```js
const isPersianWord = (t) => /^[\u0621-\u06FF\u200c]+$/.test(String(t ?? ''));
isPersianWord('می\u200cخواهم');   // true
isPersianWord('می خواهم');        // false
```

بازهٔ `0621–06FF` حروف عربی و فارسی را می‌گیرد. ارقام فارسی `06F0–06F9` هم داخل
همین بازه‌اند؛ اگر رقم را نمی‌خواهی، آن را جدا کن.

## اجرای تست‌ها

```
cd solutions && node --test
cd solutions && py -3 -m pytest -q
```
