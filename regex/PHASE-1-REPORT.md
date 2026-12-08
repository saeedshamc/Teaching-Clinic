# گزارش پایان فاز ۱ — شروع و مبانی

فاز ۱ کامل شد: ۱۰ جلسه، هر کدام با طرح درس، کد اجراشدنی، تمرین، پاسخ تشریحی و پروژه.

## جلسات

| # | جلسه | موضوع | مسیر |
|---|---|---|---|
| ۱ | `session-01-what-is-regex` | Regex چیست، کاربردها، مرزهایش | `00-setup/` |
| ۲ | `session-02-toolchain-setup` | نصب و راه‌اندازی ابزارها (Node، Python، regex101) | `00-setup/` |
| ۳ | `session-03-literals-and-metacharacters` | متن ثابت، متاکاراکتر، escape | `01-basics/` |
| ۴ | `session-04-character-classes` | کلاس کاراکتر، بازه، نقیض | `01-basics/` |
| ۵ | `session-05-shorthand-classes` | `\d` `\w` `\s` و نسخهٔ POSIX | `01-basics/` |
| ۶ | `session-06-anchors` | `^` `$` `\A` `\z` و تفاوت موتورها | `01-basics/` |
| ۷ | `session-07-word-boundaries` | `\b` و `\B` | `01-basics/` |
| ۸ | `session-08-quantifiers-basics` | `*` `+` `?` `{n,m}` | `01-basics/` |
| ۹ | `session-09-dot-and-escaping` | نقطه، `\xNN`، `[\s\S]`، ساخت الگو از متن خام | `01-basics/` |
| ۱۰ | `session-10-combining-basics` | ترکیب مبانی: کد پستی، موبایل، نام کاربری، IPv4، نسخه، پلاک، CSV، فاکتور | `01-basics/` |

## ساختار هر جلسه

```text
session-NN-.../
├── README.md              # اهداف، پیش‌نیاز، مدت، تئوری، جزءبه‌جزء، خطاهای رایج، تفاوت موتورها، Legacy
├── src/                   # patterns.js|py (آرایهٔ CASES با مثال مثبت/منفی) + demo + تست
├── exercises/EXERCISES.md
├── solutions/             # پاسخ + توضیح + تست
└── project/               # PROJECT.md + solution/ با کد و تست
```

هر الگو با مثال مثبت و منفی آمده و در دو موتور (JavaScript و Python) تست می‌شود. خروجی‌های داخل README خروجی واقعی `demo.js`/`demo.py` هستند، نه نمونهٔ دست‌نویس.

## یافته‌های واقعی که در دوره مستند شدند

| موضوع | یافته |
|---|---|
| `$` | در JS انتهای مطلق است؛ در Python قبل از `\n` پایانی می‌ایستد (پس `"12345\n"` با `^\d{5}$` در Python قبول می‌شود) |
| `\d` `\w` | در Python یونیکد-aware؛ در JS فقط ASCII |
| `\A` `\Z` | در JS حرف‌های A و Z هستند، لنگر نیستند |
| نقطه | در JS `\n`، `\r`، `\u2028`، `\u2029` را نمی‌گیرد؛ در Python فقط `\n` |
| `[0-2]\d` | ساعت ۲۴ تا ۲۹ را قبول می‌کند؛ بازه با کلاس کاراکتر ممکن نیست |
| `re.escape` | در Python 3.12+ خط جدید را به `\` + خط جدید تبدیل می‌کند، نه `\n` |
| حلقهٔ `exec` | روی match عرض‌صفر بی‌نهایت می‌شود؛ `matchAll` امن است |

## آمار

- ۱۰ جلسه، ۱۰ پروژه، هر جلسه با تست JS (`node --test`) و Python (`pytest`).
- هر کامیت با پیام Conventional Commits و پوش جدا.
- هیچ `TODO` باز و هیچ تست شکسته‌ای در پایان فاز نیست.

## فاز بعد

فاز ۲ — گروه‌ها، گزینه‌ها و کمیت‌های پیشرفته (جلسات ۱۱ تا ۲۱): capturing، non-capturing، named groups، backreference، alternation و تله‌هایش، حریص/تنبل، possessive، گروه اتمیک، حالت‌های حدی و دستورهای آماده.
