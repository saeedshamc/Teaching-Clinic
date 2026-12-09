# پاسخ تمرین‌های جلسهٔ ۱۶

---

## ۱. `\d+|\d+\.\d+` روی `3.14`

فقط `"3"`. شاخهٔ اول (`\d+`) در موقعیت ۰ موفق می‌شود و چون لنگر یا ادامه‌ای نیست، موتور همان را برمی‌گرداند. `.14` دست‌نخورده می‌ماند.

## ۲. با لنگر

```regex
^(?:\d+|\d+\.\d+)$
```

`3.14` ✅. موتور `\d+` را امتحان می‌کند، `$` در موقعیت ۱ شکست می‌خورد، backtrack می‌کند و شاخهٔ دوم را امتحان می‌کند.

**درس:** لنگر، backtracking را مجبور می‌کند. بدون لنگر، اولین موفقیت کافی است.

## ۳. `\bcat|dog\b` روی `hotdog`

`true` — چون `dog\b` در انتهای `hotdog` می‌گیرد. نسخهٔ درست:

```regex
\b(?:cat|dog)\b
```

مرز واژه باید **بیرون** گروه باشد تا برای هر دو شاخه اعمال شود.

## ۴. `matchExtent`

```js
function matchExtent(text) {
  return {
    shortFirst: /a|ab/.exec(text)?.[0] ?? null,
    longFirst: /ab|a/.exec(text)?.[0] ?? null,
  };
}
```

`ab` → `{shortFirst: 'a', longFirst: 'ab'}`.

## ۵. `+` در برابر `*`

| الگو | `''` | چرا |
|---|---|---|
| `^(?:a\|b)+$` | ❌ | `+` حداقل یک تکرار می‌خواهد |
| `^(?:a\|b)*$` | ✅ | `*` صفر تکرار را هم قبول می‌کند |

این تفاوت در اعتبارسنجی مهم است: `*` رشتهٔ خالی را قبول می‌کند، پس اگر خالی مجاز نیست، `+` بگذارید.

## ۶. `replace` در برابر `re.sub`

```js
'3.14'.replace(/\d+|\d+\.\d+/, 'X')   // 'X.14'  ← فقط اولین match
```

```python
re.sub(r'\d+|\d+\.\d+', 'X', '3.14')  # 'X.X'   ← همهٔ matchها
```

`String.replace` بدون پرچم `g` فقط اولین match را عوض می‌کند؛ `re.sub` به‌طور پیش‌فرض همه را. برای رفتار یکسان:

```js
'3.14'.replace(/\d+|\d+\.\d+/g, 'X')          // 'X.X'
re.sub(r'\d+|\d+\.\d+', 'X', '3.14', count=1)  # 'X.14'
```

## ۷. جایگزینی از بلندترین

```js
function replaceLongestFirst(text, mapping) {
  const keys = Object.keys(mapping).sort((a, b) => b.length - a.length);
  const pattern = new RegExp(keys.map(escapeLiteral).join('|'), 'g');
  return text.replace(pattern, (m) => mapping[m]);
}
```

`filename and file` با `{file: 'F', filename: 'FN'}` → `FN and F`.

بدون مرتب‌سازی: `Fname and F`.

## ۸. ماژول کامل

| تصمیم | دلیل |
|---|---|
| مرتب‌سازی نزولی طول | پیشوند، بلندترین کلید را نمی‌شکند |
| `escapeLiteral` | کلیدها داده‌اند، نه الگو |
| `wordBoundary` اختیاری | «داخل کلمهٔ دیگر» را هم کنترل می‌کند |
| `counts` با callback | شمارش بدون پاس دوم روی متن |
| نقشهٔ خالی → متن اصلی | جلوگیری از الگوی `(?:)` که خطاست |

خروجی واقعی:

```text
=== ترتیب ساده (اشتباه) ===
"filename and file" با (?:file|filename) → "پروندهname and پرونده"
=== ترتیب بلندترین اول ===
"filename and file" با (?:filename|file) → "نام‌پرونده and پرونده"
=== گزارش ===
{"text":"نام‌پرونده and پرونده","counts":{"filename":1,"file":1}}
```
