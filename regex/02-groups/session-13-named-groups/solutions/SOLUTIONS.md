# پاسخ تمرین‌های جلسهٔ ۱۳

---

## ۱. تاریخ با نام

JavaScript:

```js
const m = /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/.exec('2024-07-15');
m.groups.year;   // '2024'
```

Python:

```python
m = re.search(r'^(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})$', '2024-07-15')
m.group('year')   # '2024'
m.groupdict()     # {'year': '2024', 'month': '07', 'day': '15'}
```

## ۲. گروه نام‌دار و بی‌نام با هم

گروه دوم (`(\d{2})`) نام ندارد، پس در `m.groups` نمی‌آید. `m.groups` فقط کلیدهای **نام‌دار** را دارد: `{year: '2024'}`. شماره‌ها همچنان کار می‌کنند: `m[2]` برابر `'07'`.

## ۳. گروه نام‌دار اختیاری

- JS: `undefined` — ولی کلید `ext` در شیء هست (`'ext' in m.groups === true`).
- Python: `None`.

`JSON.stringify` کلید با مقدار `undefined` را **حذف** می‌کند؛ برای همین خروجی JSON در JS کلید `ext` را نشان نمی‌دهد. اگر کلید لازم است، `g.ext ?? null` بگذارید.

## ۴. نحو دو موتور

| موتور | نحو |
|---|---|
| JavaScript | `(?<year>\d{4})` |
| Python | `(?P<year>\d{4})` |

- `(?<year>...)` در Python 3.14 خطا می‌دهد: `PatternError: unknown extension ?<y at position 1`.
- `(?P<year>...)` در JS خطا می‌دهد: `Invalid group`.

Java و .NET مثل JS هستند؛ PHP هر دو را قبول می‌کند.

## ۵. `dateParts` و `toDmy`

```js
const DATE = /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/;

function dateParts(text) {
  const m = DATE.exec(String(text ?? '').trim());
  return m ? m.groups : null;
}

function toDmy(text) {
  const parts = dateParts(text);
  return parts ? `${parts.day}/${parts.month}/${parts.year}` : null;
}
```

**نکته:** خروجی `dateParts` شیء با پروتوتایپ `null` است. برای `deepStrictEqual` و برای کتابخانه‌های دیگر، با `{ ...groups }` به شیء ساده تبدیلش کنید.

## ۶. `phoneParts`

```js
function phoneParts(text) {
  const m = /^(?<phone>\d{11})(?: ext (?<ext>\d{1,4}))?$/.exec(String(text ?? '').trim());
  if (!m) return null;
  return { phone: m.groups.phone, ext: m.groups.ext ?? null };
}
```

`'09121234567'` → `{phone: '09121234567', ext: null}`. `?? null` لازم است تا خروجی برای JSON و مقایسه یکسان باشد.

## ۷. `toPlainObject`

```js
function toPlainObject(groups) {
  const out = {};
  for (const [key, value] of Object.entries(groups)) {
    if (value !== undefined) out[key] = value;
  }
  return out;
}
```

`m.groups` دو مشکل دارد:

1. پروتوتایپ `null` دارد؛ بعضی کتابخانه‌ها و `deepStrictEqual` به آن ایراد می‌گیرند.
2. کلیدهای `undefined` را دارد، پس `Object.keys` چیزی را نشان می‌دهد که مقدار ندارد.

## ۸. پارسر نسخه

| تصمیم | دلیل |
|---|---|
| نام‌ها به‌جای شماره | الگو قابل تغییر است، کد نه |
| `prerelease` با `null` | «نسخهٔ نهایی» یک حالت مشخص است، نه رشتهٔ خالی |
| مقایسهٔ عددی `major/minor/patch` | `1.10 > 1.2` در عدد، ولی در متن برعکس |
| مقایسهٔ متنی `prerelease` | ساده‌سازی صادقانه؛ SemVer دقیق قاعدهٔ نقطه‌ای دارد |
| `sortVersions` نامعتبر‌ها را جدا می‌کند | یک ورودی بد نباید کل مرتب‌سازی را بیندازد |

خروجی واقعی:

```text
=== تجزیهٔ نسخه ===
"v1.2.3" → {"major":1,"minor":2,"patch":3,"prerelease":null}
"v1.2.3-beta.4" → {"major":1,"minor":2,"patch":3,"prerelease":"beta.4"}
"1.2.3" → null
=== مقایسه ===
v1.2.3 در برابر v1.10.0 → -1
v2.0.0 در برابر v2.0.0 → 0
v1.2.3-beta.4 در برابر v1.2.3 → -1
=== مرتب‌سازی ===
["v1.10.0","v1.2.3","v1.2.3-beta.4","bad"] → ["v1.2.3-beta.4","v1.2.3","v1.10.0"] | نامعتبر: 1
```
