# پاسخ‌های جلسهٔ ۲۸

کد: [`solutions.js`](solutions.js) و [`solutions.py`](solutions.py).

## ۱ — رنگ با flag محدود

```js
const isHexColor = (t) => /^(?i:#[0-9a-f]{6})$/.test(String(t ?? ''));
isHexColor('#A1B2C3');   // true
```

`(?i:...)` به‌جای flag سراسری، فقط همین گروه را بی‌توجه می‌کند.

## ۲ — عدد اتمیک

```js
const atomicInteger = (t) => {
  const m = /^(?=(\d+))\1$/.exec(String(t ?? ''));
  return m ? m[1] : null;
};
atomicInteger('123');   // '123'
atomicInteger('12a');   // null
```

## ۳ — نسخه با گروه نام‌دار

```js
const m = /^(?<major>\d+)\.(?<minor>\d+)$/.exec(text);
m.groups;   // { major: '2', minor: '14' }
```

در Python همین الگو با `(?P<major>...)` نوشته می‌شود.

## ۴ — نقل‌قول جفت

```js
const isQuoted = (t) => /^(?<q>['"]).*\k<q>$/.test(String(t ?? ''));
isQuoted('"hi"');    // true
isQuoted('"hi\'');   // false
```

## ۵ — جفت‌های ab

```js
const isRepeatedAb = (t) => /^(?:ab)+$/.test(String(t ?? ''));
isRepeatedAb('abab');   // true
isRepeatedAb('aba');    // false
```

`(?:...)` گروه می‌سازد ولی شماره نمی‌گیرد؛ برای تکرار مناسب است.

## ۶ — واژهٔ تکراری

```js
const m = /^(\w+)\s\1$/.exec(text);
m[1];   // 'go'
```

## ۷ — پیشوند بی‌توجه

```js
const startsWithIgnoreCase = (t, p) =>
  new RegExp(`^(?i:${escape(p)})`).test(String(t ?? ''));
startsWithIgnoreCase('Hello', 'he');   // true
```

پیشوند را escape کن، وگرنه `.` در `'a.'` هر کاراکتری را می‌پذیرد.

## ۸ — عدد قبل از واحد

```js
const numberBefore = (t, unit) =>
  new RegExp(`^(?=(\\d+))\\1${escape(unit)}$`).exec(String(t ?? ''))?.[1] ?? null;
numberBefore('12px', 'px');   // '12'
numberBefore('12em', 'px');   // null
```

lookahead مثل گروه اتمیک است: بعد از گرفتن عدد، موتور برنمی‌گردد.

## اجرای تست‌ها

```
cd solutions && node --test
cd solutions && py -3 -m pytest -q
```
