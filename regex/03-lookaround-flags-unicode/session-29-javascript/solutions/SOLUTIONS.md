# پاسخ‌های جلسهٔ ۲۹

کد: [`solutions.js`](solutions.js) و [`solutions.py`](solutions.py).

## ۱ — همهٔ عددها

```js
const allNumbers = (t) => String(t ?? '').match(/\d+/g) || [];
allNumbers('a1b22');   // ['1', '22']
```

## ۲ — شمارش تطابق

```js
const countMatches = (t, p) => (String(t ?? '').match(new RegExp(p, 'g')) || []).length;
countMatches('a1b2', '\\d');   // 2
```

## ۳ — استخراج سرخط

```js
const titles = (md) =>
  Array.from(String(md ?? '').matchAll(/^[ \t]*#+[ \t]*(.+)$/gm), (m) => m[1]);
titles('# A\ntext\n## B');   // ['A', 'B']
```

`[ \t]*` بهتر از `\s*` است، چون `\s` خط جدید را هم می‌خورد و خط بعدی را قربانی می‌کند.

## ۴ — جایگزینی همه

```js
const replaceAll = (t, n, r) =>
  String(t ?? '').replace(new RegExp(escape(n), 'g'), () => r);
```

تابع جایگزین لازم است تا `$&` در متن جایگزین تفسیر نشود.

## ۵ — برش با جداکننده

```js
const splitKeep = (t, sep) => String(t ?? '').split(new RegExp(`(${sep})`));
splitKeep('a1b', '\\d');   // ['a', '1', 'b']
```

## ۶ — فاصله‌های اضافی

```js
const collapseSpaces = (t) => String(t ?? '').replace(/\s+/g, ' ').trim();
```

## ۷ — واژهٔ اول خط

```js
const lineWords = (t) => Array.from(String(t ?? '').matchAll(/^\s*(\w+)/gm), (m) => m[1]);
```

## ۸ — پوشاندن رقم‌ها

```js
const maskDigits = (t) => String(t ?? '').replace(/\d/g, '#');
maskDigits('a1b22');   // 'a#b##'
```

## اجرای تست‌ها

```
cd solutions && node --test
cd solutions && py -3 -m pytest -q
```
