# جلسهٔ ۴۰ — ripgrep

`rg` جای `grep -r` را می‌گیرد: سریع‌تر است، `.gitignore` را می‌فهمد، نوع فایل
را می‌شناسد و خروجی JSON می‌دهد. این جلسه با ripgrep 16.0.0 اجرا شد. این build
با PCRE2 ساخته نشده بود؛ پس `-P` خطا داد.

## اهداف یادگیری

- `rg` را روی یک پوشه اجرا کنید و `-n` و `-c` را بشناسید.
- با `-t` نوع فایل و با `-g` و `!` فیلتر کنید.
- `-F` را برای متن خام و `-U` را برای چندخطی به کار ببرید.
- کد خروج ۰، ۱ و ۲ را تفسیر کنید.
- بدانید `-P` به build با PCRE2 نیاز دارد.

## خروجی واقعی probe

```text
ripgrep: ripgrep 16.0.0
PCRE2: PCRE2 is not available in this build of ripgrep.

=== پایه ===
...notes.md:3:cat and dog live here.
...code.js:4:const cat = 'cat';

=== شمارش ===
...notes.md:1
...code.js:1

=== فایل‌ها ===
...notes.md
...code.js

=== PCRE و multiline ===
rg: PCRE2 is not available in this build of ripgrep
...nested.txt:1:first line a
...nested.txt:2:second line b

=== fixed و نقطه ===
...notes.md:5:The a.b file is literal.
...notes.md:5:The a.b file is literal.
...data.txt:1:a1b22
```

تست‌های واقعی:

```text
ripgrep 20 passed, 0 failed
ripgrep solutions 9 passed, 0 failed
ripgrep project 9 passed, 0 failed
```

## یافته‌های واقعی

**۱) `-c` تعداد خط می‌دهد، نه تعداد تطابق.** `rg -c -w cat` برای فایلی با دو
`cat` در یک خط عدد ۱ می‌دهد؛ برای تعداد، `rg -o | wc -l` بنویس.

**۲) `-P` در build پیش‌فرض نیست.** این build با `cargo install ripgrep` ساخته
شد و PCRE2 نداشت: `rg: PCRE2 is not available in this build of ripgrep`.
برای lookbehind باید rg را با قابلیت PCRE2 نصب کنی یا از `grep -P` استفاده کنی.

**۳) کد خروج سه حالت دارد.** `0` تطابق پیدا شد، `1` پیدا نشد، `2` خطا. اسکریپت
باید هر سه را جدا بررسی کند.

**۴) `-F` نقطه را متن می‌کند.** `rg -F 'a.b'` فقط `a.b` را می‌گیرد؛ بدون `-F`
`a.b` الگو است و `a1b` را هم می‌گیرد.

**۵) `-U` چندخطی را ممکن می‌کند.** `rg -U 'a\nsecond'` فایل `nested.txt` را
پیدا می‌کند.

**۶) فایل مخفی پیش‌فرض رد می‌شود.** `rg` فایل‌های `.`-دار و `.gitignore` را
نمی‌گردد؛ `--hidden` و `--no-ignore` لازم است.

**۷) خروجی JSON ساخت‌یافته است.** هر تطابق یک شیء با `"type":"match"` دارد؛
برای ابزارسازی مناسب است.

## تفاوت‌ها

| موضوع | rg | grep -r | JS | Python |
|---|---|---|---|---|
| سرعت | بالا | متوسط | — | — |
| gitignore | ✅ | ❌ | — | — |
| نوع فایل | `-t` | ❌ | — | — |
| چندخطی | `-U` | ❌ | `s` flag | `re.S` |
| PCRE | با build | `-P` در GNU | ✅ | ✅ |
| JSON | ✅ | ❌ | — | — |

## خطاهای رایج

1. **`-c` به‌جای `-o | wc -l`** → عدد کم.
2. **`-P` بدون PCRE2** → خطا؛ build را بررسی کن.
3. **فراموش کردن `--hidden`** → فایل مخفی پیدا نمی‌شود.
4. **`-g` با مسیر مطلق** → فیلتر اعمال نمی‌شود.
5. **`-U` بدون `-n`** → جای خط معلوم نیست.
6. **نادیده گرفتن کد خروج ۲** → خطای الگو پنهان می‌شود.

## پروژه

اسکریپت جستجوی مخزن با هفت تابع و تست.

## تست‌ها

```bash
RG=/path/to/rg bash src/tests.sh              # 20
RG=/path/to/rg bash solutions/tests.sh        # 9
RG=/path/to/rg bash project/solution/tests.sh # 9
cd src && node --test                         # 6
cd src && py -3 -m pytest -q                  # 11
```

## جلسهٔ بعد

**Find & Replace در ویرایشگرها** — regex در VS Code، جستجوی چندفایلی و
گروه‌های جایگزینی.
