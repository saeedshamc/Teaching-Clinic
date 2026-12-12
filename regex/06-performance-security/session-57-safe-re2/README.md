# جلسهٔ ۵۷ — اعتبارسنجی امن و RE2

انتخاب موتور بخشی از امنیت است. موتور backtracking قدرت بیشتر و خطر بیشتر
دارد؛ موتور خطی مثل RE2 همیشه خطی است و برخی ویژگی‌ها را ندارد. این جلسه
زیرمجموعهٔ مشترک را می‌سنجد و با Go واقعی مقایسه می‌کند.

## الگوها و مرزها

```text
(?=  (?!          lookahead        RE2 ندارد
(?<= (?<!         lookbehind       RE2 ندارد
\1                backreference   RE2 ندارد
(?>  a++          atomic/possessive  RE2 ندارد
(?<name>          نام گروه        هر دو، با شکل متفاوت
\p{L}             کلاس یونیکد     هر دو
```

## خروجی واقعی Go (RE2)

```text
=== Go / RE2 ===
n=    18 matched=false 0ns
n=    22 matched=false 0ns
n=    26 matched=false 0ns
n=    30 matched=false 0ns
n=   100 matched=false 0ns
n=  1000 matched=false 0ns
n=100000 matched=false 2878000ns

(a)\1        → خطا: error parsing regexp: invalid escape sequence: `\1`
(?<=a)b      → خطا: error parsing regexp: invalid named capture: `(?<=a)b`
(?>a+)b      → خطا: error parsing regexp: invalid or unsupported Perl syntax: `(?>`
a++          → خطا: error parsing regexp: invalid nested repetition operator: `++`
(?P<x>a)     → پذیرفته
```

## خروجی واقعی JavaScript و پایتون

```text
^\d{3}-\d{4}$                      linear=true  engine=re2  []
^[a-z]+@[a-z]+\.[a-z]{2,}$         linear=true  engine=re2  []
(?=.*[A-Z]).{8,}                   linear=false engine=pcre ["lookahead"]
(a)\1                              linear=false engine=pcre ["backreference"]
(?>a+)b                            linear=false engine=pcre ["atomic"]
(?<year>\d{4})-(?<month>\d{2})     linear=true  engine=re2  []

(?<year>\d{4}) → (?P<year>\d{4})

JS (backtracking) n=22 → 140.028ms
Python (backtracking) n=22 → 121.858ms
```

## یافته‌های واقعی

**۱) RE2 همان الگوی بد را در ۱۰۰٬۰۰۰ نویسه در `2.878ms` رد کرد.** در
جاوااسکریپت همان الگو روی ۲۷ نویسه `140ms` بود. تفاوت ساختاری است، نه
تنظیمات.

**۲) RE2 با ورودی کوچک زیر یک میکروثانیه است.** تا `n=1000` زمان گزارش‌شده
`0ns` بود چون زیر دقت ساعت است. رشد خطی است.

**۳) Go ویژگی‌های backtracking را با خطای روشن رد می‌کند.** backreference،
lookbehind، atomic و possessive هر یک پیام جدا داشتند. این بهترین حالت است:
خطا در زمان ساخت الگو، نه در زمان اجرا.

**۴) شکل نام گروه فرق دارد.** Go `(?P<x>a)` را می‌پذیرد و JS `(?<x>a)`.
`(?<x>` را باید به `(?P<x>` تبدیل کرد.

**۵) `\p{L}` در هر دو موتور هست.** کلاس یونیکد مانع مهاجرت نیست.

**۶) بازرس ساده مثبت کاذب می‌دهد.** الگوی `[+*?}]\+` در ابتدا `\p{L}+` را
possessive دید. `}` را از فهرست برداشتم. بازرس متن الگو را می‌خواند، نه
ساختار آن را؛ پس گزارش آن راهنماست.

**۷) بازرس lookbehind در ابتدا `(?<year>` را هم می‌گرفت.** با `\(\?<[=!]`
درست شد. ترتیب و دقت شاخه‌ها مهم است.

**۸) انتخاب موتور پیش از نوشتن الگو انجام می‌شود.** اگر بعد از نوشتن ۵۰ الگو
تصمیم بگیری، migration گران است.

## خطاهای رایج

1. **lookahead در مسیر امن** → موتور خطی آن را رد می‌کند.
2. **backreference برای تکرار** → در RE2 خطا.
3. **نام گروه JS در Go** → خطای ساخت.
4. **انتخاب موتور بعد از نوشتن کد** → بازنویسی گران.
5. **اعتماد کامل به بازرس متنی** → مثبت و منفی کاذب.
6. **فرض یکسان بودن `$` و `\Z`** → تفاوت موتور.

## پروژه

تصمیم موتور: تحلیل الگوها، تقسیم بین RE2 و PCRE، تبدیل نام گروه، الگوی ایمیل
در زیرمجموعهٔ خطی و مقایسهٔ دو سبک رمز عبور.

## تست‌ها

```bash
cd src && node --test        # 6
cd src && py -3 -m pytest -q # 6
cd src && go run src/re2_probe.go
cd solutions && node --test  # 6
cd solutions && py -3 -m pytest -q  # 6
cd project/solution && node --test  # 6
```

## جلسهٔ بعد

**پروژهٔ نهایی: پارسر لاگ** — همهٔ آموخته‌ها در یک ابزار.
