# پاسخ‌های جلسهٔ ۲۴

کد: [`solutions.js`](solutions.js) و [`solutions.py`](solutions.py).

## ۱ — دلار بدون سنت

```js
const dollarsOnly = (t) => firstMatch('(?<=\\$)\\d+(?=\\.\\d{2})', t);
dollarsOnly('$12.50');   // '12'
dollarsOnly('$12.5');    // null
```

چپ شرط دارد (`$`)، راست هم شرط دارد (دو رقم اعشار). خود عدد مصرف می‌شود.

## ۲ — دقیقاً سه رقم

```js
const exactThree = (t) => firstMatch('(?<!\\d)\\d{3}(?!\\d)', t);
exactThree('1234 567');   // '567'
```

دو شرط منفی، عدد سه رقمی را از دو طرف می‌بندند.

## ۳ — جدا کردن واحد

```js
const separateUnits = (t) => String(t ?? '').replace(/(?<=\\d)(?=[A-Za-z])/g, ' ');
separateUnits('10px 20em');   // '10 px 20 em'
```

بدون lookaround باید کل تطابق را بنویسی و همان را برگردانی: `(\d)([A-Za-z])` → `'$1 $2'`.

## ۴ — بریدن در مرز

```js
const splitAtBorder = (t) => String(t ?? '').split(/(?<=\\d)(?=[A-Za-z])/);
splitAtBorder('10px');   // ['10', 'px']
```

`split` با lookaround جداکننده را از خروجی حذف می‌کند.

## ۵ — همهٔ جفت‌ها

```js
const allPairs = (t) => Array.from(String(t ?? '').matchAll(/(?=(\\w\\w))/g), (m) => m[1]);
allPairs('abcd');   // ['ab', 'bc', 'cd']
```

بدون lookahead فقط جفت‌های غیرهم‌پوشان پیدا می‌شوند: `['ab', 'cd']`.

## ۶ — واژهٔ آخر

```js
const lastWord = (t) => firstMatch('(?<=\\s)\\S+(?=$)', t);
lastWord('ab cd');    // 'cd'
lastWord('ab cd ');   // null
```

## ۷ — واژهٔ کامل

```js
const wholeWord = (t, w) => new RegExp(`(?<!\\\\w)${w}(?!\\\\w)`).test(String(t ?? ''));
```

`\b` هم همین کار را می‌کند، ولی `(?<!\w)...(?!\w)` با کاراکترهای غیرواژه‌ای هم درست است.
برای متن کاربر، `word` را با `escape` پاک کن؛ در کد این کار انجام شده است.

## ۸ — camelCase با دو شرط

```js
const camelToKebab = (t) => String(t ?? '').replace(/(?<=[a-z])(?=[A-Z])/g, '-');
camelToKebab('fooBar');   // 'foo-Bar'
camelToKebab('FooBar');   // 'Foo-Bar'
```

حرف اول بزرگ، قبلش حرف کوچک ندارد، پس خط تیره نمی‌گیرد.

## اجرای تست‌ها

```
cd solutions && node --test
cd solutions && py -3 -m pytest -q
```
