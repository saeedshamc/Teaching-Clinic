# جلسهٔ ۳۸ — Go و بستهٔ `regexp`

Go از RE2 استفاده می‌کند. RE2 زمان اجرای خطی دارد و backtracking ندارد؛ پس
lookahead، lookbehind و backreference ندارد. این جلسه با Go 1.26.3 اجرا شد.

## اهداف یادگیری

- `Compile` و `MustCompile` را درست انتخاب کنید.
- `FindAllString`، `FindAllStringSubmatch` و `SubexpIndex` را به کار ببرید.
- `ReplaceAllStringFunc` را بنویسید.
- `Split` و محدودیتش را بشناسید.
- بدانید چرا Go این قابلیت‌ها را ندارد.

## الگوها

| # | نیاز | الگو |
|---|---|---|
| ۱ | شمارهٔ تلفن | `^(?P<area>\d{3})-(?P<num>\d{4})$` |
| ۲ | واژه | `[a-z]+` |
| ۳ | کاما | `,` |
| ۴ | lookbehind | `(?<=ab)c` — در Go خطا |
| ۵ | ریشهٔ کلمه | `\bcat\b` |
| ۶ | رنگ هگزا | `#(?:[0-9a-f]{6})` |

## خروجی واقعی

```text
Go: go1.26.3
submatch → [021-1234 021 1234]
SubexpIndex(num) → 2
ReplaceAllStringFunc → a11b22
ReplaceAllString ${1} → [ab] 12
Split → [a b,c]
QuoteMeta → a\.b
Longest → aaa
Go 11 passed, 0 failed
```

پایتون برای مقایسه:

```text
find_all('ab 12 cd') → ['ab', 'cd']
double_digits('a1b2') → 'a11b22'
bracket_words('ab 12 cd') → '[ab] 12 [cd]'
split_limit('a,b,c', 2) → ['a', 'b,c']
\d روی ۱۲۳ → True
lookahead → پذیرفته شد
```

## یافته‌های واقعی

**۱) `\d` در Go فقط ASCII است.** `regexp.MustCompile(`\d`)` روی `'۱۲۳'` نمی‌گیرد؛
`\p{Nd}` می‌گیرد. Python برعکس است.

**۲) lookahead و backreference در Go خطای کامپایل می‌دهند.** `a(?=b)` و `(a)\1`
پذیرفته نمی‌شوند. علتش نبود backtracking در RE2 است.

**۳) `ReplaceAllString` از `${1}` پشتیبانی می‌کند.** خروجی `[${1}]` روی `'ab 12'`
می‌شود `'[ab] 12'`.

**۴) `Split` با حد، مثل JS است.** `[a b,c]` با حد ۲.

**۵) `Longest()` حالت چپ‌گرا را به بلندترین تغییر می‌دهد.** برای `a+` روی
`'aaa'` مقدار `'aaa'` می‌دهد.

**۶) `QuoteMeta` معادل `re.escape` است.** `a.b` می‌شود `a\.b`.

**۷) `SubexpIndex("num")` شمارهٔ گروه را می‌دهد.** مقدار ۲ برای گروه دوم؛ صفر
کل تطابق است.

## تفاوت‌ها

| موضوع | Go | Python | JS | PCRE |
|---|---|---|---|---|
| `\d` فارسی | ❌ | ✅ | ❌ | با `u` ✅ |
| lookahead | ❌ | ✅ | ✅ | ✅ |
| backreference | ❌ | ✅ | ✅ | ✅ |
| تملک | ❌ | ✅ | ❌ | ✅ |
| جایگزینی تابعی | `ReplaceAllStringFunc` | `sub` با تابع | `replace` | `preg_replace_callback` |
| quote | `QuoteMeta` | `re.escape` | `RegExp.escape` | `preg_quote` |

## خطاهای رایج

1. **`MustCompile` با ورودی کاربر** → panic؛ `Compile` استفاده کن.
2. **انتظار lookahead** → وجود ندارد.
3. **`FindStringSubmatch` به‌جای `FindAllStringSubmatch`** → فقط اولین.
4. **`\d` برای رقم فارسی** → `\p{Nd}` بنویس.
5. **`Split` با `-1`** → همه تکه‌ها؛ با عدد، حد.
6. **فراموش کردن `QuoteMeta`** → الگوی خراب.

## پروژه

پاک‌سازی متن در Go با معادل JS و Python.

## تست‌ها

```bash
cd probe && go run main.go   # 11
cd src && node --test        # 8
cd src && py -3 -m pytest -q # 12
cd solutions && node --test  # 4
cd solutions && py -3 -m pytest -q  # 5
```

## جلسهٔ بعد

**Bash** — `grep -E`، `sed`، `awk` و تفاوت BRE و ERE در خط فرمان.
