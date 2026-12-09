# پاسخ‌های جلسهٔ ۲۳

کد: [`solutions.js`](solutions.js) و [`solutions.py`](solutions.py).

## ۱ — عدد بعد از px

```js
const afterPx = (t) => firstMatch('(?<=px)\\d+', t);
afterPx('12px34');   // '34'
afterPx('34px');     // null
```

lookbehind شرط است، نه بخشی از تطابق. `px` در خروجی نیست.

## ۲ — عددی که px قبلش نیست

```js
const notAfterPx = (t) => firstMatch('(?<!px)\\d+', t);
notAfterPx('12px34');   // '12'
notAfterPx('px34');     // '4'  ← تله
```

روی `'px34'` موتور از جایگاه `34` رد می‌شود، ولی از جایگاه `4` رد نمی‌شود:
حرف قبل `4` برابر `'3'` است، نه `'px'`. برای بستن این راه یک شرط دیگر اضافه کن:

```js
/(?<!px)(?<!\d)\d+/
```

با این الگو `'px34'` نتیجهٔ `null` می‌دهد و `'12px34'` هنوز `'12'`.

## ۳ — مبلغ بعد از علامت ارز

```js
const amountAfterSign = (t) => firstMatch('(?<=[$€])\\d+(?:\\.\\d+)?', t);
amountAfterSign('$12.50');   // '12.50'
amountAfterSign('12.50$');   // null
```

## ۴ — خط تیره بین دو رقم

```js
const dashBetweenDigits = (t) => /(?<=\d)-(?=\d)/.test(String(t ?? ''));
```

lookbehind و lookahead با هم یک «پنجرهٔ سه‌کاراکتری» می‌سازند و رقم‌ها را مصرف نمی‌کنند.

## ۵ — جایگاه بین حرف و رقم

```js
function positionBetween(text) {
  const m = /(?<=\w)(?=\d)/.exec(String(text ?? ''));
  return m ? { index: m.index, length: m[0].length } : null;
}
positionBetween('a1');   // { index: 1, length: 0 }
```

تطابق خالی است، ولی `index` نقطهٔ درج را می‌دهد.

## ۶ — جداکنندهٔ هزار

```js
const thousands = (v) => String(v ?? '').replace(/(?<=\d)(?=(\\d{3})+$)/g, ',');
thousands('1234567');   // '1,234,567'
```

هر جایگاهی که رقم قبلش است و بعدش مضربی از سه رقم تا انتها هست، کاما می‌گیرد.

## ۷ — واژه‌های بعد از فاصله

```js
const wordsAfterSpace = (t) => String(t ?? '').match(/(?<=\\s)\\w+/g) ?? [];
wordsAfterSpace('ab cd ef');   // ['cd', 'ef']
```

## ۸ — نسخه بعد از @

```js
const versionAfterAt = (t) => firstMatch('(?<=@)\\d+\\.\\d+\\.\\d+', t);
versionAfterAt('pkg@1.2.3');   // '1.2.3'
```

این الگو در Python هم قبول می‌شود، چون طول lookbehind ثابت است:

```python
re.search(r"(?<=@)\d+\.\d+\.\d+", "pkg@1.2.3")   # تطابق
re.compile(r"(?<=@\w*)")                          # error: fixed-width
```

## اجرای تست‌ها

```
cd solutions && node --test
cd solutions && py -3 -m pytest -q
```
