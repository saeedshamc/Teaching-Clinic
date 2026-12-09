# گزارش پایان فاز ۲ — گروه‌ها، گزینه‌ها و کمیت‌های پیشرفته

فاز ۲ کامل شد: ۱۱ جلسه (۱۱ تا ۲۱). هر جلسه طرح درس، کد اجراشدنی، تمرین، پاسخ تشریحی و پروژه دارد.
همهٔ تست‌ها پیش از هر کامیت پاس شده‌اند.

## جلسات

| # | جلسه | موضوع |
|---|---|---|
| ۱۱ | `session-11-capturing-groups` | گروه‌های capturing، شماره‌گذاری، `exec` و `findall` |
| ۱۲ | `session-12-non-capturing-groups` | `(?:...)` و هزینهٔ گروه اضافه |
| ۱۳ | `session-13-named-groups` | `(?<name>)` در JS و `(?P<name>)` در Python |
| ۱۴ | `session-14-backreferences` | `\1`، `\k<name>`، `(?P=name)` |
| ۱۵ | `session-15-alternation` | `|`، ترتیب شاخه‌ها، گروه‌بندی |
| ۱۶ | `session-16-alternation-traps` | شاخهٔ کوتاه‌تر، لنگر، الگوی بی‌اثر |
| ۱۷ | `session-17-greedy-and-lazy` | حریص، تنبل، `?` بعد از کمیت |
| ۱۸ | `session-18-possessive-quantifiers` | `a*+` و تفاوت موتورها |
| ۱۹ | `session-19-atomic-groups` | `(?>...)` و معادل JS با lookahead |
| ۲۰ | `session-20-quantifier-edge-cases` | `a{0}`، `a{2,}`، بازهٔ معکوس، `a{,2}` |
| ۲۱ | `session-21-ready-recipes` | دستورهای آماده و تله‌های حریصی |

## ساختار هر جلسه

```text
session-NN-.../
├── README.md              # اهداف، پیش‌نیاز، مدت، تئوری، جزءبه‌جزء، خطاهای رایج، تفاوت موتورها، Legacy
├── src/                   # patterns.js|py (آرایهٔ CASES) + demo + تست
├── exercises/EXERCISES.md
├── solutions/             # پاسخ + توضیح + تست
└── project/               # PROJECT.md + solution/ با کد و تست
```

خروجی‌های README از اجرای واقعی `demo.js` و `demo.py` آمده‌اند.

## یافته‌های واقعی که در دوره مستند شدند

| موضوع | یافته |
|---|---|
| گروه نام‌دار | Python 3.14 اگر `(?<name>)` ببیند خطای `unknown extension ?<y` می‌دهد؛ شکل درست `(?P<name>)` است |
| backreference | JS `\k<name>` دارد؛ Python `(?P=name)` یا `\1` |
| `re.sub` | پیش‌فرض همهٔ تطابق‌ها را عوض می‌کند؛ `replace` در JS بدون `g` فقط اولی |
| possessive | JS `a*+` ندارد و خطای `Nothing to repeat` می‌دهد |
| گروه اتمیک | JS `(?>)` ندارد؛ معادل lookahead یک گروه اضافه می‌سازد و شماره‌ها را جابه‌جا می‌کند |
| `a{2,1}` | JS: `numbers out of order`؛ Python: `min repeat greater than max repeat` |
| `a**` | JS: `Nothing to repeat`؛ Python: `multiple repeat` |
| `a{,2}` | در JS متن ثابت است؛ در Python کمیت‌سنج `{0,2}` |
| `\.\d{0,2}` | `1.` را قبول می‌کند؛ برای اعتبارسنجی `{1,2}` لازم است |
| `(\w)+` | گروه فقط آخرین تکرار را نگه می‌دارد |
| `$` | JS انتهای مطلق؛ Python قبل از `\n` پایانی هم می‌ایستد |
| تنبل با لنگر | `^<b>.*?</b>$` باز هم دو تگ را یکی می‌بیند |

## آمار

- ۱۱ جلسه، ۱۱ پروژه، هر جلسه با تست JS (`node --test`) و Python (`py -3 -m pytest`).
- هر جلسه یک کامیت Conventional Commits و یک پوش.
- هیچ `TODO` باز و هیچ تست شکسته‌ای در پایان فاز نیست.

## نکتهٔ اجرایی

جلسهٔ ۲۰ در یک کامیت با پیام `chore(electron)` از سوی کار همزمان در همین مخزن ثبت شد،
نه با پیام `feat(regex)`. فایل‌ها کامل و پوش‌شده‌اند. پیام آن کامیت بازنویسی نشد تا تاریخچه عوض نشود.

## فاز بعد

فاز ۳ — Lookaround، flagها، یونیکد و موتورها (جلسات ۲۲ تا ۳۳):
lookahead، lookbehind، ترکیب lookaround، flagها، Unicode و propertyها، متن فارسی و راست‌به‌چپ،
PCRE، JavaScript، Python `re` و `regex`، Java و .NET، Go و Rust، POSIX BRE/ERE.
