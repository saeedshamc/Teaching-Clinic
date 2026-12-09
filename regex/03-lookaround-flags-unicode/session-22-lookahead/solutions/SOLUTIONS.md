# پاسخ‌های جلسهٔ ۲۲

کد: [`solutions.js`](solutions.js) و [`solutions.py`](solutions.py).

## ۱ — px

```js
const hasPxValue = (t) => /\d+(?=px)/.test(String(t ?? ''));
```

`(?=px)` شرط است، نه بخشی از تطابق. عدد مصرف می‌شود، `px` نه.

## ۲ — عددی که px نیست

```js
const notPxValue = (t) => /\d+(?![\dpx])/.test(String(t ?? ''));
```

`\d+(?!px)` روی `'12px'` عدد `1` می‌دهد: `\d+` اول `12` را می‌گیرد، `(?!px)` رد می‌کند،
موتور یک رقم برمی‌گردد و `1` را می‌پذیرد. با `[\dpx]` این برگشت بسته می‌شود.

## ۳ — foo قبل از bar

```js
const fooBeforeBar = (t) => /foo(?=bar)/.test(String(t ?? ''));
firstMatch('foo(?=bar)', 'foobar');   // 'foo'
```

## ۴ — دو شرط

```js
const hasBoth = (t) => /^(?=.*a)(?=.*b).*$/.test(String(t ?? ''));
```

هر lookahead از موقعیت `^` کل رشته را می‌بیند. ترتیب مهم نیست.

## ۵ — کوچک و بزرگ

```js
const hasLowerUpper = (t) => /^(?=.*[a-z])(?=.*[A-Z]).*$/.test(String(t ?? ''));
```

## ۶ — شرط پایان

```js
const endsWithBar = (t) => /bar(?=$)/.test(String(t ?? ''));
```

`(?=$)` همان `$` است، ولی می‌شود آن را با شرط دیگری ترکیب کرد.

## ۷ — نگاه بدون مصرف

```js
function peekThree(text) {
  const m = /(?=(\d{3}))\d/.exec(String(text ?? ''));
  return m ? { match: m[0], groups: m.slice(1) } : null;
}
```

`match` برابر `'1'` است، ولی گروه `'123'`. این کار برای «بخوان ولی مصرف نکن» است.

## ۸ — camelCase

```js
const splitCamel = (t) => String(t ?? '').replace(/(?=[A-Z])/g, '-');
```

lookahead عرض صفر است، پس جای خالی می‌گذارد و حرف را نگه می‌دارد:
`'fooBarBaz'` → `'foo-Bar-Baz'`.

## اجرای تست‌ها

```
cd solutions && node --test
cd solutions && py -3 -m pytest -q
```
