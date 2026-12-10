# پاسخ‌های جلسهٔ ۳۰

کد: [`solutions.py`](solutions.py) و [`solutions.js`](solutions.js).

## ۱ — همهٔ عددها

```python
def all_numbers(value):
    return re.findall(r"\d+", str(value or ""))
all_numbers("a1b22");   # ['1', '22']
```

## ۲ — کد معتبر

```python
def is_valid_code(value):
    return re.fullmatch(r"[A-Z]{2}-\d{3}", str(value or "")) is not None
is_valid_code("AB-123");   # True
```

`fullmatch` بهتر از `^...$` است، چون شرط «کل رشته» را صریح می‌کند.

## ۳ — تاریخ با گروه نام‌دار

```python
m = re.search(r"(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})", text)
m.groupdict();   # {'year': '2026', 'month': '12', 'day': '10'}
```

## ۴ — برچسب‌ها

```python
def replace_tags(value):
    return re.sub(r"\[(/?\w+)\]", lambda m: f"<{m.group(1)}>", text(value))
replace_tags("[b]hi[/b]");   # '<b>hi</b>'
```

`/?` لازم است، وگرنه برچسب بسته پیدا نمی‌شود.

## ۵ — برش با حد

```python
def split_limited(value, limit):
    if limit <= 0:
        return [value]
    return re.split(r";", value, maxsplit=limit)
split_limited("a;b;c", 1);   # ['a', 'b;c']
```

## ۶ — متن خاص

```python
def escape_input(value, candidate):
    return re.fullmatch(re.escape(value), candidate) is not None
escape_input("a.b", "axb");   # False
```

## ۷ — match یا search

```python
m = re.match(r"[a-z]+", raw)
s = re.search(r"[a-z]+", raw)
```

`match` فقط ابتدا را می‌بیند. `search` هر جا را.

## ۸ — هم‌پوشان

```python
def overlapping_spans(value, word):
    return [
        (m.start(1), m.end(1))
        for m in re.finditer(rf"(?=({re.escape(word)}))", value)
    ]
overlapping_spans("aaaa", "aa");   # [(0, 2), (1, 3), (2, 4)]
```

`finditer` روی lookahead تطابق خالی می‌دهد؛ بازهٔ گروه، جای واقعی را می‌دهد.
با `regex` می‌شود `regex.finditer(word, text, overlapped=True)`.

## اجرای تست‌ها

```
cd solutions && node --test
cd solutions && py -3 -m pytest -q
```
