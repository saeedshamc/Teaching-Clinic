# دورهٔ جامع Regular Expression — ۶۰ جلسه

این دوره از صفر مطلق شروع می‌شود (نصب ابزار و اولین الگو) و به پروژه‌های واقعی و مباحث امنیتی/کارایی می‌رسد. هر جلسه یک پوشهٔ مستقل با طرح درس، کد اجراشدنی، تمرین، پاسخ تشریحی و پروژهٔ کوچک است.

## این دوره برای چه کسی است؟

- برنامه‌نویسی که Regex را «حفظی» بلد است و می‌خواهد واقعاً بفهمد موتور چطور کار می‌کند.
- کسی که با `grep` و `sed` و ویرایشگر کار می‌کند و می‌خواهد الگوهای درست و سریع بنویسد.
- کسی که باید فرم‌ها را اعتبارسنجی کند و نگران ReDoS و امنیت است.
- کسی که با متن فارسی/عربی، ارقام فارسی و یونیکد سر و کله می‌زند.

## پیش‌نیازها

- آشنایی مقدماتی با یک زبان برنامه‌نویسی (JavaScript یا Python کافی است).
- توانایی کار با ترمینال در حد `cd` و اجرای یک دستور.
- هیچ دانشی از Regex لازم نیست؛ جلسهٔ ۱ از تعریف شروع می‌کند.

## ساختار دوره

| فاز | پوشه‌ها | جلسات |
|---|---|---|
| ۱ | `00-setup` (۲) + `01-basics` (۸) | ۱۰ |
| ۲ | `02-groups-alternation` (۶) + `03-quantifiers-advanced` (۵) | ۱۱ |
| ۳ | `04-lookaround-flags-unicode` (۶) + `05-engines-flavors` (۶) | ۱۲ |
| ۴ | `06-regex-in-languages` (۸) + `07-testing-debugging-tools` (۳) | ۱۱ |
| ۵ | `08-real-world-patterns` (۸) | ۸ |
| ۶ | `09-performance-security` (۵) + `99-capstone-projects` (۳) | ۸ |
| **جمع** | | **۶۰** |

## فهرست کامل ۶۰ جلسه

### فاز ۱ — شروع و مبانی

| # | جلسه | موضوع |
|---|---|---|
| ۰۱ | [00-setup/session-01-what-is-regex](00-setup/session-01-what-is-regex/) | Regex چیست، کجا استفاده می‌شود، فرقش با جستجوی ساده |
| ۰۲ | [00-setup/session-02-toolchain-setup](00-setup/session-02-toolchain-setup/) | نصب Node، Python، Git، VS Code، grep/sed/ripgrep |
| ۰۳ | [01-basics/session-03-literals-and-metacharacters](01-basics/session-03-literals-and-metacharacters/) | متن ثابت، متاکاراکترها، escape |
| ۰۴ | [01-basics/session-04-character-classes](01-basics/session-04-character-classes/) | کلاس کاراکتر، بازه، نقیض |
| ۰۵ | [01-basics/session-05-shorthand-classes](01-basics/session-05-shorthand-classes/) | `\d` `\w` `\s` و نسخهٔ POSIX آن‌ها |
| ۰۶ | [01-basics/session-06-anchors](01-basics/session-06-anchors/) | `^` `$` `\A` `\z` و دام‌هایشان |
| ۰۷ | [01-basics/session-07-word-boundaries](01-basics/session-07-word-boundaries/) | `\b` `\B` و `\<` `\>` قدیمی |
| ۰۸ | [01-basics/session-08-quantifiers-basics](01-basics/session-08-quantifiers-basics/) | `*` `+` `?` `{n,m}` |
| ۰۹ | [01-basics/session-09-dot-and-escaping](01-basics/session-09-dot-and-escaping/) | نقطه، escape کردن متاکاراکترها، رفتار خط جدید |
| ۱۰ | [01-basics/session-10-combining-basics](01-basics/session-10-combining-basics/) | ساختن الگو برای نیاز واقعی، اولین اعتبارسنجی‌ها |

### فاز ۲ — گروه‌ها، گزینه‌ها و کمیت‌سنج‌های پیشرفته

| # | جلسه | موضوع |
|---|---|---|
| ۱۱ | [02-groups-alternation/session-11-capturing-groups](02-groups-alternation/session-11-capturing-groups/) | گروه‌های capturing و شماره‌گذاری |
| ۱۲ | [02-groups-alternation/session-12-non-capturing-groups](02-groups-alternation/session-12-non-capturing-groups/) | `(?:...)` و هزینهٔ گروه |
| ۱۳ | [02-groups-alternation/session-13-named-groups](02-groups-alternation/session-13-named-groups/) | `(?<name>...)` و `(?P<name>...)` |
| ۱۴ | [02-groups-alternation/session-14-backreferences](02-groups-alternation/session-14-backreferences/) | `\1` و `\k<name>` |
| ۱۵ | [02-groups-alternation/session-15-alternation](02-groups-alternation/session-15-alternation/) | `\|` و ترتیب شاخه‌ها |
| ۱۶ | [02-groups-alternation/session-16-alternation-pitfalls](02-groups-alternation/session-16-alternation-pitfalls/) | شاخهٔ خالی، تقدم، تله‌های رایج |
| ۱۷ | [03-quantifiers-advanced/session-17-greedy-vs-lazy](03-quantifiers-advanced/session-17-greedy-vs-lazy/) | حریص، تنبل، و اثرش روی نتیجه |
| ۱۸ | [03-quantifiers-advanced/session-18-possessive-quantifiers](03-quantifiers-advanced/session-18-possessive-quantifiers/) | `*+` `++` و موتورهایی که پشتیبانی می‌کنند |
| ۱۹ | [03-quantifiers-advanced/session-19-atomic-groups](03-quantifiers-advanced/session-19-atomic-groups/) | `(?>...)` و قطع بازگشت |
| ۲۰ | [03-quantifiers-advanced/session-20-quantifier-edge-cases](03-quantifiers-advanced/session-20-quantifier-edge-cases/) | `{0}`، کمیت روی گروه خالی، حلقهٔ بی‌پایان |
| ۲۱ | [03-quantifiers-advanced/session-21-greedy-traps-and-recipes](03-quantifiers-advanced/session-21-greedy-traps-and-recipes/) | دستورهای آماده برای مشکلات واقعی |

### فاز ۳ — Lookaround، Flagها، یونیکد و موتورها

| # | جلسه | موضوع |
|---|---|---|
| ۲۲ | [04-lookaround-flags-unicode/session-22-lookahead](04-lookaround-flags-unicode/session-22-lookahead/) | lookahead مثبت و منفی |
| ۲۳ | [04-lookaround-flags-unicode/session-23-lookbehind](04-lookaround-flags-unicode/session-23-lookbehind/) | lookbehind و محدودیت طول |
| ۲۴ | [04-lookaround-flags-unicode/session-24-lookaround-combinations](04-lookaround-flags-unicode/session-24-lookaround-combinations/) | ترکیب‌ها، capture داخل lookaround |
| ۲۵ | [04-lookaround-flags-unicode/session-25-flags](04-lookaround-flags-unicode/session-25-flags/) | `i m s g u x y` و معادل‌های inline |
| ۲۶ | [04-lookaround-flags-unicode/session-26-unicode-properties](04-lookaround-flags-unicode/session-26-unicode-properties/) | `\p{...}`، نرمال‌سازی، گرافیم |
| ۲۷ | [04-lookaround-flags-unicode/session-27-persian-arabic-text](04-lookaround-flags-unicode/session-27-persian-arabic-text/) | متن فارسی/عربی، RTL، ارقام فارسی، نیم‌فاصله |
| ۲۸ | [05-engines-flavors/session-28-pcre](05-engines-flavors/session-28-pcre/) | PCRE/PCRE2 و ویژگی‌هایش |
| ۲۹ | [05-engines-flavors/session-29-javascript](05-engines-flavors/session-29-javascript/) | موتور V8/ECMAScript |
| ۳۰ | [05-engines-flavors/session-30-python-re-and-regex](05-engines-flavors/session-30-python-re-and-regex/) | `re` و ماژول `regex` |
| ۳۱ | [05-engines-flavors/session-31-java-dotnet](05-engines-flavors/session-31-java-dotnet/) | Java و .NET |
| ۳۲ | [05-engines-flavors/session-32-go-re2-rust](05-engines-flavors/session-32-go-re2-rust/) | RE2 و crate `regex` |
| ۳۳ | [05-engines-flavors/session-33-posix-bre-ere](05-engines-flavors/session-33-posix-bre-ere/) | BRE/ERE، کلاس‌های POSIX |

### فاز ۴ — Regex در زبان‌ها و ابزارها

| # | جلسه | موضوع |
|---|---|---|
| ۳۴ | [06-regex-in-languages/session-34-javascript-api](06-regex-in-languages/session-34-javascript-api/) | `RegExp`، `match`، `replace`، `split` |
| ۳۵ | [06-regex-in-languages/session-35-python-api](06-regex-in-languages/session-35-python-api/) | `re.compile`، `finditer`، `sub` |
| ۳۶ | [06-regex-in-languages/session-36-php](06-regex-in-languages/session-36-php/) | `preg_*` و PCRE |
| ۳۷ | [06-regex-in-languages/session-37-java](06-regex-in-languages/session-37-java/) | `Pattern` و `Matcher` |
| ۳۸ | [06-regex-in-languages/session-38-go](06-regex-in-languages/session-38-go/) | `regexp` و محدودیت‌های RE2 |
| ۳۹ | [06-regex-in-languages/session-39-bash-grep-sed-awk](06-regex-in-languages/session-39-bash-grep-sed-awk/) | خط فرمان: `grep`، `sed`، `awk` |
| ۴۰ | [06-regex-in-languages/session-40-ripgrep](06-regex-in-languages/session-40-ripgrep/) | `rg` و جستجوی کد |
| ۴۱ | [06-regex-in-languages/session-41-editors-find-replace](06-regex-in-languages/session-41-editors-find-replace/) | Find & Replace در ویرایشگرها |
| ۴۲ | [07-testing-debugging-tools/session-42-regex101-regexr](07-testing-debugging-tools/session-42-regex101-regexr/) | خواندن خروجی ابزارهای آنلاین |
| ۴۳ | [07-testing-debugging-tools/session-43-debugging-backtracking](07-testing-debugging-tools/session-43-debugging-backtracking/) | دیباگ گام‌به‌گام و backtracking |
| ۴۴ | [07-testing-debugging-tools/session-44-testing-documenting-patterns](07-testing-debugging-tools/session-44-testing-documenting-patterns/) | تست و مستندسازی الگو |

### فاز ۵ — الگوهای دنیای واقعی

| # | جلسه | موضوع |
|---|---|---|
| ۴۵ | [08-real-world-patterns/session-45-email](08-real-world-patterns/session-45-email/) | ایمیل، محدودیت‌های عملی |
| ۴۶ | [08-real-world-patterns/session-46-url](08-real-world-patterns/session-46-url/) | URL، دامنه، مسیر، کوئری |
| ۴۷ | [08-real-world-patterns/session-47-phone-date](08-real-world-patterns/session-47-phone-date/) | تلفن و تاریخ |
| ۴۸ | [08-real-world-patterns/session-48-ip-address](08-real-world-patterns/session-48-ip-address/) | IPv4، IPv6، MAC |
| ۴۹ | [08-real-world-patterns/session-49-password-validation](08-real-world-patterns/session-49-password-validation/) | رمز عبور و قوانین ترکیبی |
| ۵۰ | [08-real-world-patterns/session-50-log-parsing](08-real-world-patterns/session-50-log-parsing/) | پارس لاگ‌های رایج |
| ۵۱ | [08-real-world-patterns/session-51-csv-and-delimited](08-real-world-patterns/session-51-csv-and-delimited/) | CSV و متن جداشده |
| ۵۲ | [08-real-world-patterns/session-52-data-extraction-cleanup](08-real-world-patterns/session-52-data-extraction-cleanup/) | استخراج داده و پاک‌سازی متن |

### فاز ۶ — کارایی، امنیت و پروژه‌های نهایی

| # | جلسه | موضوع |
|---|---|---|
| ۵۳ | [09-performance-security/session-53-backtracking-cost](09-performance-security/session-53-backtracking-cost/) | هزینهٔ backtracking |
| ۵۴ | [09-performance-security/session-54-catastrophic-backtracking](09-performance-security/session-54-catastrophic-backtracking/) | backtracking فاجعه‌بار |
| ۵۵ | [09-performance-security/session-55-redos-defense](09-performance-security/session-55-redos-defense/) | ReDoS و دفاع |
| ۵۶ | [09-performance-security/session-56-optimization-techniques](09-performance-security/session-56-optimization-techniques/) | تکنیک‌های بهینه‌سازی |
| ۵۷ | [09-performance-security/session-57-secure-validation-re2](09-performance-security/session-57-secure-validation-re2/) | اعتبارسنجی امن و RE2 |
| ۵۸ | [99-capstone-projects/session-58-project-log-parser](99-capstone-projects/session-58-project-log-parser/) | پروژه: پارسر لاگ |
| ۵۹ | [99-capstone-projects/session-59-project-text-cleanup-tool](99-capstone-projects/session-59-project-text-cleanup-tool/) | پروژه: ابزار پاک‌سازی متن |
| ۶۰ | [99-capstone-projects/session-60-project-pattern-library](99-capstone-projects/session-60-project-pattern-library/) | پروژه: کتابخانهٔ الگو با تست |

## ساختار هر جلسه

```
session-XX-title/
├── README.md            # طرح درس: اهداف، تئوری، جزءبه‌جزء، خطاها، جمع‌بندی
├── src/
│   ├── patterns.js      # الگوها + مثال مثبت/منفی + تست با node --test
│   ├── patterns.py      # همان، برای Python
│   └── demo.js|demo.py  # اجرای نمونه و چاپ نتیجه
├── exercises/EXERCISES.md
├── solutions/           # پاسخ کامل + توضیح + تست پاسخ‌ها
└── project/PROJECT.md + project/solution/
```

## نسخه‌های مرجع

همهٔ الگوها با این نسخه‌ها اجرا و تست شده‌اند:

| ابزار | نسخه |
|---|---|
| Node.js | 24.x (V8 13.x) |
| Python | 3.14 (`re`، و `regex` فقط جایی که صریح ذکر شده) |
| Git Bash / GNU grep | 3.x |

اگر الگویی فقط در یک موتور کار می‌کند، در همان جلسه صریح نوشته شده است.

## نحوهٔ اجرای تست‌ها

در هر پوشهٔ جلسه:

```bash
# تست‌های JavaScript
node --test src/ solutions/ project/solution/

# تست‌های Python
py -3 -m pytest -q src solutions project/solution
```

## قراردادهای محتوا

- هر الگو با مثال **مثبت (باید match شود)** و **منفی (نباید match شود)** همراه است.
- الگوهای پیچیده با حالت verbose (`x`) یا کامنت چندخطی نوشته می‌شوند.
- الگوهای قدیمی (POSIX BRE/ERE، `\<` `\>`، `[[:alpha:]]`، syntaxهای منسوخ) بخش جداگانهٔ **Legacy** دارند: چه بود، چه شد، کجا هنوز لازم است.
- هیچ `TODO` و کد ناقصی در پاسخ‌ها نیست.

## وضعیت پیشرفت

فهرست چک‌لیستی فازها و جلسات در [PROGRESS.md](PROGRESS.md) است.
