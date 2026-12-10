# پاسخ‌های جلسهٔ ۲۵

کد: [`solutions.js`](solutions.js) و [`solutions.py`](solutions.py).

## ۱ — رنگ هگز

```js
const isHexColor = (t) => /^#?[0-9a-f]{6}$/i.test(String(t ?? ''));
isHexColor('#A1B2C3');   // true
isHexColor('#A1B2G3');   // false
```

`i` هم حروف بزرگ `A-F` را قبول می‌کند، هم کوچک.

## ۲ — شمارش خط‌ها

```js
const lineCount = (t) => (String(t ?? '').match(/^\w+$/gm) || []).length;
lineCount('a\n\nb\n');   // 2
```

بدون `m` فقط یک تطابق ممکن است، چون `^` و `$` به کل متن می‌چسبند.

## ۳ — نقطه در چند خط

```js
const hasDotAll = (t) => /^a.+b$/s.test(String(t ?? ''));
hasDotAll('a\nb');   // true
```

`+` تضمین می‌کند دست‌کم یک کاراکتر بین `a` و `b` باشد.

## ۴ — تاریخ ISO

```js
const isIsoDate = (t) => /^\d{4}-\d{2}-\d{2}$/.test(String(t ?? ''));
isIsoDate('2026-12-10');   // true
isIsoDate('2026-12-1');    // false
```

در Python همین الگو با `re.X` و توضیح نوشته شده است؛ نسخهٔ JS باید فشرده باشد.

## ۵ — یک کاراکتر

```js
const isOneCodePoint = (t) => /^.$/u.test(String(t ?? ''));
isOneCodePoint('😀');   // true
```

بدون `u`، `.` فقط یک واحد کد می‌گیرد و ایموجی دو واحدی رد می‌شود.

## ۶ — مقایسهٔ بی‌توجه

```js
const sameIgnoreCase = (a, b) => new RegExp(`^${escape(a)}$`, 'i').test(String(b ?? ''));
sameIgnoreCase('Hello', 'hELLo');   // true
sameIgnoreCase('a.b', 'axb');       // false
```

`a` را escape کن، وگرنه `a.b` نقطه را به‌عنوان «هر کاراکتر» می‌خواند.

## ۷ — واژهٔ اول خط

```js
function firstLineWord(t) {
  const m = /^[^\w\n]*(\w+)/m.exec(String(t ?? ''));
  return m ? m[1] : null;
}
firstLineWord('ab\ncd');   // 'ab'
firstLineWord('  ab');     // 'ab'
```

`m` باعث می‌شود `^` ابتدای خط را ببیند. `[^\w\n]*` فاصله‌های اول خط را رد می‌کند
ولی از خط جدید نمی‌گذرد.

## ۸ — واژهٔ کامل بی‌توجه

```js
const hasWordIgnoreCase = (t, w) =>
  new RegExp(`(?<!\\w)${escape(w)}(?!\\w)`, 'i').test(String(t ?? ''));
hasWordIgnoreCase('Cat scatter', 'cat');   // true
hasWordIgnoreCase('scatter', 'cat');       // false
```

`i` روی lookaround هم اثر دارد، پس `Cat` با `cat` برابر می‌شود.

## اجرای تست‌ها

```
cd solutions && node --test
cd solutions && py -3 -m pytest -q
```
