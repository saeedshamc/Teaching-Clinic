# پاسخ‌های جلسهٔ ۲۰

کد کامل: [`solutions/solutions.js`](solutions.js) و [`solutions/solutions.py`](solutions.py).

## ۱ — صفر تا دو رقم

```js
const optionalDigits = (t) => /^\d{0,2}$/.test(String(t ?? ''));
```

```python
def optional_digits(text):
    return re.search(r"^\d{0,2}$", str(text or "")) is not None
```

حد پایین صفر یعنی کل بخش اختیاری است. `'123'` سه رقم دارد و رد می‌شود.

## ۲ — دست‌کم دو

```js
const atLeastTwo = (t) => /^a{2,}$/.test(String(t ?? ''));
```

```python
def at_least_two(text):
    return re.search(r"^a{2,}$", str(text or "")) is not None
```

## ۳ — کمیت روی گروه

```js
const repeatAbGroup = (t) => /^(?:ab){0,2}$/.test(String(t ?? ''));
```

```python
def repeat_ab_group(text):
    return re.search(r"^(?:ab){0,2}$", str(text or "")) is not None
```

`(?:ab)` یک واحد است. کمیت روی کل واحد می‌نشیند، نه فقط روی `b`.

## ۴ — حلقهٔ تهی‌پذیر

```js
const emptyLoopOk = (t) => /^(?:a*)*$/.test(String(t ?? ''));
```

```python
def empty_loop_ok(text):
    return re.search(r"^(?:a*)*$", str(text or "")) is not None
```

موتور بعد از یک تکرار تهی، تکرار را متوقف می‌کند. پس حلقهٔ بی‌پایان نمی‌سازد.
اگر چنین محافظی نبود، `(?:a*)*` روی هر ورودی گیر می‌کرد.

## ۵ — دستهٔ خطا

```js
function errorKind(pattern) {
  try {
    new RegExp(pattern);
    return null;
  } catch (error) {
    if (/numbers out of order/.test(error.message)) return 'order';
    if (/Nothing to repeat/.test(error.message)) return 'repeat';
    return 'other';
  }
}
```

```python
def error_kind(pattern):
    try:
        re.compile(pattern)
        return None
    except re.error as error:
        message = str(error)
        if "min repeat greater than max repeat" in message:
            return "order"
        if "multiple repeat" in message:
            return "repeat"
        return "other"
```

پیام‌ها یکسان نیستند. `a{2,1}` در JS «numbers out of order» و در Python
«min repeat greater than max repeat» می‌دهد.

## ۶ — حریص و تنبل

```js
function greedyVsLazy(text) {
  const greedy = /a{2,3}/.exec(text);
  const lazy = /a{2,3}?/.exec(text);
  return { greedy: greedy ? greedy[0] : null, lazy: lazy ? lazy[0] : null };
}
```

```python
def greedy_vs_lazy(text):
    greedy = re.search(r"a{2,3}", text)
    lazy = re.search(r"a{2,3}?", text)
    return {"greedy": greedy.group(0) if greedy else None,
            "lazy": lazy.group(0) if lazy else None}
```

## ۷ — تلهٔ `{0,2}`

```js
const validPrice = (t) => /^-?\d+(?:\.\d{1,2})?$/.test(String(t ?? '').trim());
const validPriceLoose = (t) => /^-?\d+(?:\.\d{0,2})?$/.test(String(t ?? '').trim());
```

```python
def valid_price(text):
    return re.search(r"^-?\d+(?:\.\d{1,2})?$", str(text or "").strip()) is not None

def valid_price_loose(text):
    return re.search(r"^-?\d+(?:\.\d{0,2})?$", str(text or "").strip()) is not None
```

`\.\d{0,2}` یعنی نقطه با صفر تا دو رقم. پس `'1.'` هم قبول می‌شود.
برای اعتبارسنجی، حد پایین را ۱ بگذار: `\.\d{1,2}`.

## ۸ — تفاوت موتورها

```js
console.log(/^a{,2}$/.test('a{,2}')); // true — متن ثابت
```

```python
print(bool(re.search(r"^a{,2}$", "aa")))  # True — کمیت‌سنج ۰ تا ۲
```

JS آکولاد بدون حد پایین را کمیت‌سنج نمی‌داند. Python آن را `{0,2}` می‌خواند.
اگر الگو بین دو زبان مشترک است، همیشه هر دو حد را بنویس: `a{0,2}`.

## اجرای تست‌ها

```
cd solutions && node --test
cd solutions && py -3 -m pytest -q
```
