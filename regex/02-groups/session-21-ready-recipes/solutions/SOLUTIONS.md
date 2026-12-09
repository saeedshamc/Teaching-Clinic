# پاسخ‌های جلسهٔ ۲۱

کد: [`solutions.js`](solutions.js) و [`solutions.py`](solutions.py).

## ۱ — trim

```js
const trimText = (t) => String(t ?? '').replace(/^\s+|\s+$/g, '');
```

```python
def trim_text(text):
    return re.sub(r"^\s+|\s+$", "", str(text or ""))
```

بدون `g`، JavaScript فقط یک طرف را پاک می‌کند. `re.sub` در Python پیش‌فرض همه را عوض می‌کند.

## ۲ — splitCsv

```js
const splitCsv = (t) => String(t ?? '').split(/\s*,\s*/);
```

```python
def split_csv(text):
    return re.split(r"\s*,\s*", str(text or ""))
```

فاصله در الگو آمده است، پس لازم نیست بعد از جدا کردن `trim` کنی.

## ۳ — parseKeyValue

```js
function parseKeyValue(text) {
  const m = /^([A-Za-z_]\w*)\s*=\s*(.*)$/.exec(trimText(text));
  return m ? { key: m[1], value: m[2].replace(/\s+$/, '') } : null;
}
```

```python
def parse_key_value(text):
    m = re.search(r"^([A-Za-z_]\w*)\s*=\s*(.*)$", trim_text(text))
    if not m:
        return None
    return {"key": m.group(1), "value": re.sub(r"\s+$", "", m.group(2))}
```

`(.*)$` تا آخر خط می‌رود. پس `a = x=y` مقدار `x=y` می‌دهد.

## ۴ — findQuoted

```js
function findQuoted(text) {
  const found = String(text ?? '').match(/"[^"]*"/g) || [];
  return found.map((s) => s.slice(1, -1));
}
```

```python
def find_quoted(text):
    return [s[1:-1] for s in re.findall(r'"[^"]*"', str(text or ""))]
```

## ۵ — stripComments

```js
function stripComments(text) {
  return String(text ?? '')
    .split(/\r?\n/)
    .map((line) => line.replace(/\s*#.*$/, '').replace(/\s+$/, ''))
    .filter((line) => line !== '');
}
```

```python
def strip_comments(text):
    lines = re.split(r"\r?\n", str(text or ""))
    cleaned = [re.sub(r"\s*#.*$", "", line) for line in lines]
    cleaned = [re.sub(r"\s+$", "", line) for line in cleaned]
    return [line for line in cleaned if line != ""]
```

## ۶ — removeBlankLines

```js
const removeBlankLines = (t) =>
  String(t ?? '').split(/\r?\n/).filter((line) => !/^\s*$/.test(line));
```

```python
def remove_blank_lines(text):
    return [line for line in re.split(r"\r?\n", str(text or ""))
            if not re.search(r"^\s*$", line)]
```

## ۷ — countWords

```js
const countWords = (t) => (String(t ?? '').match(/\b\w+\b/g) || []).length;
```

```python
def count_words(text):
    return len(re.findall(r"\b\w+\b", str(text or "")))
```

## ۸ — firstBoldContent

```js
function firstBoldContent(text) {
  const m = /<b>([^<]*)<\/b>/.exec(String(text ?? ''));
  return m ? m[1] : null;
}
```

```python
def first_bold_content(text):
    m = re.search(r"<b>([^<]*)</b>", str(text or ""))
    return m.group(1) if m else None
```

`<b>(.*)</b>` حریص است. برای `<b>x</b><b>y</b>` گروه ۱ می‌شود `x</b><b>y`.
کلاس `[^<]*` این کار را نمی‌کند. تنبل `(.*?)` هم روی یک تگ درست کار می‌کند،
ولی با `^` و `$` باز هم همه را می‌خورد.
