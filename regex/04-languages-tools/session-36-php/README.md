# جلسهٔ ۳۶ — PHP و PCRE

PHP روی PCRE2 کار می‌کند. این جلسه با PHP 8.5.8 و PCRE 10.44 اجرا شد. الگوها
با `u` یونیکد می‌شوند، lookbehind محدود است، تملک و `x` کار می‌کنند، و در
جایگزینی باید از `$1` استفاده کنی، نه `$<name>`.

## اهداف یادگیری

- `preg_match`، `preg_match_all`، `preg_replace_callback` را به کار ببرید.
- تفاوت `/\d/u` و `/\d/` روی رقم فارسی را ببینید.
- محدودیت lookbehind در PCRE را بشناسید.
- بدانید گروه نام‌دار در جایگزینی PHP با `$1` کار می‌کند.
- `preg_quote` را برای ورودی کاربر به کار ببرید.

## الگوها

| # | نیاز | الگو |
|---|---|---|
| ۱ | رقم یونیکد | `/^\d+$/u` |
| ۲ | شمارهٔ تلفن | `/^(?<area>\d{3})-(?<num>\d{4})$/` |
| ۳ | تملک | `/^a++b$/` |
| ۴ | lookbehind ثابت | `/(?<=ab)c/` |
| ۵ | الگوی x | `/(?x) ^ \d{4} - \d{2} $ /` |
| ۶ | رنگ هگزا | `/#(?:[0-9a-f]{6})/` |

## خروجی واقعی

```text
PHP 8.5.8 / PCRE 10.44 2024-06-07

bracket_word → '[ab] 12'
split_limit 2 → array ( 0 => 'a', 1 => 'b,c', )
split_limit 1 → array ( 0 => 'a,b,c', )
escape_literal → 'a\\.b'
has_unicode_digit ۱۲۳ → true

=== رفتار PCRE ===
(?<=a+)b روی aab → false
preg_last_error_msg → 'Internal error'
(?<=a{1,3})b روی aab → 1
a++b روی aaab → 1
(?x) در ابتدا → 1
(?x) در میان → 0
جایگزینی $1 → '[ab] 12'
جایگزینی $<w> → '[$<w>] 12'
preg_split با گروه → array ( 0 => 'a', 1 => '1', 2 => 'b', )
الگوی خراب → false
```

JavaScript برای مقایسه:

```text
\d با u روی ۱۲۳ → false
\p{Nd} با u روی ۱۲۳ → true
(?<=a+)b روی aab → true
a++b → SyntaxError: Invalid regular expression: /a++b/: Nothing to repeat
(?x) a → SyntaxError: Invalid regular expression: /(?x) a/: Invalid group
```

## یافته‌های واقعی

**۱) `\d` با `u` در PHP رقم فارسی را می‌گیرد.** `preg_match('/\d/u', '۱۲۳')`
مقدار ۱ می‌دهد و بدون `u` مقدار ۰. در JS برعکس است: `\d` همیشه ASCII است.

**۲) lookbehind متغیر در PCRE خطای کامپایل می‌دهد.**
`/(?<=a+)b/` هشدار `length of lookbehind assertion is not limited` می‌دهد،
`preg_match` مقدار `false` می‌دهد و `preg_last_error_msg()` می‌شود
`'Internal error'`. طول محدود مثل `(?<=a{1,3})` کار می‌کند.

**۳) گروه نام‌دار در جایگزینی PHP کار نمی‌کند.** `$1`، `${1}` و `\1` کار
می‌کنند؛ `$<w>`، `${w}` و `\g<w>` عیناً در خروجی می‌مانند.

**۴) `(?x)` فقط در ابتدای الگو اثر دارد.** `/(?x) a b+ /` می‌گیرد، ولی
`/ (?x) a b+ /` نه؛ چون فاصله و `(` قبل از flag معنا پیدا می‌کند.

**۵) `preg_match` برای الگوی خراب `false` می‌دهد، نه خطا.** با `@` هشدار را
خاموش کن و با `preg_last_error()` بررسی کن.

**۶) `preg_split` با `PREG_SPLIT_DELIM_CAPTURE` جداکننده را نگه می‌دارد.**

## تفاوت موتورها

| موضوع | PHP/PCRE | JS | Python |
|---|---|---|---|
| رقم یونیکد با `\d` | با `u` ✅ | ❌ | ✅ |
| lookbehind متغیر | ❌ خطا | ✅ | ❌ خطا |
| تملک `a++` | ✅ | ❌ | ✅ (3.11+) |
| flag `x` | ✅ | ❌ | ✅ |
| نام گروه در جایگزینی | `$1` | `$<name>` | `\g<name>` |
| الگوی خراب | `false` | `SyntaxError` | `re.error` |

## خطاهای رایج

1. **فراموش کردن `u`** → رقم و حرف فارسی درست کار نمی‌کند.
2. **lookbehind با `+` یا `*`** → خطای کامپایل.
3. **`$<name>` در جایگزینی** → متن خام در خروجی.
4. **بی‌توجهی به `false`** → خطای پنهان.
5. **`(?x)` در میان الگو** → flag به‌عنوان متن خوانده می‌شود.
6. **`preg_quote` بدون delimiter** → کاراکتر `/` escape نمی‌شود.
7. **`\D+` برای پاک‌سازی شماره** → رقم فارسی باقی می‌ماند؛ اول نرمال کن.
8. **حلقه روی `preg_replace_callback`** → بازگشت نامتناهی اگر الگو مصرف نکند.

## پروژه

پاک‌سازی دادهٔ فرم: شمارهٔ تلفن، نرمال‌سازی رقم فارسی و عربی، پوشاندن رقم،
`preg_quote`، برش فیلد و بررسی واژه.

## تست‌ها

```bash
cd src && php tests.php          # 32
cd src && node --test            # 7
cd solutions && php tests.php    # 13
cd solutions && node --test      # 5
cd project/solution && php tests.php  # 13
```

## جلسهٔ بعد

**Java و `java.util.regex`** — `Pattern`، `Matcher`، `replaceAll` با تابع و
`Pattern.COMMENTS`.
