# جلسهٔ ۴۶ — URL

URL با regex تجزیه می‌شود تا هر بخش جدا به دست آید: طرح، میزبان، پورت، مسیر،
query و fragment. الگو فقط شکل کلی را می‌سنجد و جایگزین `URL` در JavaScript یا
`urllib.parse` در پایتون نیست. برای مسیر و اعتبارسنجی، هر دو را کنار هم بگذار.

## الگو

```text
^(?<scheme>https?)://(?<host>[^/?#\s:]+)(?::(?<port>\d{1,5}))?(?<path>/[^?#\s]*)?(?:\?(?<query>[^#\s]*))?(?:#(?<fragment>\S*))?$
```

| بخش | کار |
|---|---|
| `(?<scheme>https?)` | فقط `http` و `https` |
| `[^/?#\s:]+` | میزبان تا نخستین `/`، `?`، `#`، فاصله یا `:` |
| `(?::\d{1,5})?` | پورت اختیاری، ۱ تا ۵ رقم |
| `(?<path>/…)?` | مسیر اختیاری که با `/` شروع می‌شود |
| `(?:\?…)?` و `(?:#…)?` | query و fragment اختیاری |

## خروجی واقعی JavaScript

```text
https://Ex.COM:443/p?q=1#f       valid=true
http://a.io/x?y=1#z              valid=true
ftp://a.com                      valid=false
https://a.com:123456             valid=false

parse → {"scheme":"https","host":"ex.com","port":"8443","path":"/p","query":"q=1","fragment":"f"}
extract → ["https://a.com/x","http://b.io"]
stripTracking → "https://a.com/x?id=7"
normalize → "https://a.com/x"
isRelative('/x') → true

=== مقایسه با URL استاندارد ===
URL API → host=ex.com:8443 pathname=/p port=8443 search=?q=1
URL API برای 'https://a b.com' → TypeError
```

## خروجی واقعی پایتون

```text
https://Ex.COM:443/p?q=1#f       valid=True
http://a.io/x?y=1#z              valid=True
ftp://a.com                      valid=False
https://a.com:123456             valid=False

parse → {'scheme': 'https', 'host': 'ex.com', 'port': '8443', 'path': '/p', 'query': 'q=1', 'fragment': 'f'}
extract → ['https://a.com/x', 'http://b.io']
strip_tracking → 'https://a.com/x?id=7'
normalize → 'https://a.com/x'
is_relative('/x') → True

=== مقایسه با urllib ===
urlsplit → hostname=ex.com port=8443 path=/p query=q=1
```

## یافته‌های واقعی

**۱) anchor `$` جلوی پورت ۶ رقمی را می‌گیرد.** `https://a.com:123456` با
`\d{1,5}` و `$` رد شد. بدون `$`، الگو بخشی از رشته را می‌پذیرفت.

**۲) `i` طرح و میزبان را بزرگ‌حرف می‌پذیرد.** `HTTPS://A.COM` معتبر است و
`parse` هر دو را کوچک می‌کند. برای مقایسهٔ URL این کار لازم است.

**۳) `URL API` برای `https://a b.com` خطای `TypeError` می‌دهد.** regex فقط
`false` برمی‌گرداند. API مرورگر سخت‌گیرتر است و برای اعتبارسنجی نهایی بهتر است.

**۴) IPv6 در این الگو رد می‌شود.** `http://[::1]:8080/x` نامعتبر شد، چون
میزبان `[` و `]` را نمی‌پذیرد و `:` را جداکنندهٔ پورت می‌بیند. برای IPv6 به
الگوی جدا نیاز است.

**۵) مسیر خالی به `/` تبدیل می‌شود.** `https://a.com` مسیر ندارد؛ `parse` مقدار
`/` را جایگزین می‌کند تا ساخت رشتهٔ نهایی درست باشد.

**۶) پورت پیش‌فرض در `normalize` حذف می‌شود.** `https://a.com:443/x` به
`https://a.com/x` تبدیل می‌شود و `:80` روی `http` همین‌طور.

**۷) `URL API` و `urllib` پورت پیش‌فرض را نگه می‌دارند.** `urlsplit(...).port`
مقدار `443` را برمی‌گرداند. نرمال‌سازی وظیفهٔ کد است، نه کتابخانه.

**۸) URL نسبی با `//` اشتباه گرفته می‌شود.** `//cdn.example.com/x` با
`isRelative` نسبی است، چون طرح ندارد. در HTML این نشانی معتبر است و باید جدا
رسیدگی شود.

**۹) `stripTracking` فقط پارامترهای شناخته‌شده را برمی‌دارد.** `utm_*` و
`fbclid` حذف می‌شوند و ترتیب بقیه حفظ می‌شود:
`https://a.com/x?utm_source=1&id=7&fbclid=z#f` → `https://a.com/x?id=7#f`.

**۱۰) میزبان یونیکد پذیرفته می‌شود.** `https://bücher.de/x` معتبر است، ولی
مقایسه با نام punycode یکسان نیست. برای ذخیره، نام را به punycode تبدیل کن.

## خطاهای رایج

1. **بدون لنگر** → الگو بخشی از متن را می‌پذیرد.
2. **`\S+` برای کل URL** → فاصله را نمی‌گیرد ولی `)` و `,` را هم می‌گیرد.
3. **نبود پورت محدود** → `\d{6,}` پذیرفته می‌شود.
4. **حساس بودن طرح به حرف بزرگ** → `HTTPS://` رد می‌شود.
5. **پذیرفتن `ftp` و `mailto`** → طرح را محدود کن.
6. **تجزیهٔ query با `split('&')` بدون decode** → `%26` را اشتباه جدا می‌کند.

## پروژه

پاک‌سازی لینک‌ها: اعتبارسنجی، تجزیه، حذف پارامترهای ردیابی، نرمال‌سازی و
تشخیص لینک نسبی.

## تست‌ها

```bash
cd src && node --test        # 8
cd src && py -3 -m pytest -q # 14
cd solutions && node --test  # 6
cd solutions && py -3 -m pytest -q  # 6
cd project/solution && node --test  # 6
```

## جلسهٔ بعد

**تلفن و تاریخ** — شمارهٔ بین‌المللی، تاریخ ISO و فرمت‌های محلی.
