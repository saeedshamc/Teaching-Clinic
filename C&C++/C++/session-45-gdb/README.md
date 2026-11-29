# جلسهٔ ۴۵ — دیباگ با gdb

> برنامه‌ای که کامپایل می‌شود و کرش می‌کند، از برنامه‌ای که کامپایل نمی‌شود بهتر است. بدترین حالت این است: کامپایل می‌شود، اجرا می‌شود، و فقط جوابش غلط است. gdb برای همین حالت سوم است.

---

## اهداف این جلسه

1. برنامه را با اطلاعات دیباگ (`-g`) کامپایل کنید و تفاوتش را با حالت Release ببینید.
2. با `gdb` برنامه را اجرا کنید، breakpoint بگذارید و گام‌به‌گام جلو بروید.
3. مقدار متغیرها را با `print` و `info locals` ببینید و با `watch` تغییرشان را رصد کنید.
4. خطای segmentation را با `bt` (backtrace) و `frame` ردیابی کنید.
5. بدانید چه زمانی `gdb` جواب می‌دهد و چه زمانی باید به سراغ `-fsanitize=address` رفت.

---

## ۱. سه نوع باگ

| نوع باگ | نشانه | ابزار |
|---|---|---|
| خطای کامپایل | کامپایلر پیام می‌دهد | خود کامپایلر (جلسهٔ ۱) |
| کرش (segfault، abort) | برنامه با سیگنال می‌میرد | `gdb` + `bt` |
| جواب غلط | برنامه سالم اجرا می‌شود، نتیجه اشتباه است | `gdb` + breakpoint + `print` + `watch` |
| دسترسی نامعتبر به حافظه که همیشه کرش نمی‌کند | رفتار تصادفی | `-fsanitize=address` |

gdb روی ویندوز، لینوکس و مک کار می‌کند؛ اگر نصب نیست:

```bash
sudo apt install gdb        # اوبونتو/دبیان
gdb --version               # باید نسخهٔ ۱۰ یا بالاتر بدهد
```

نسخهٔ استفاده‌شده در این جلسه: `GNU gdb (Ubuntu 17.1-2ubuntu1) 17.1` با `g++ 15.2.0`.

---

## ۲. کامپایل با اطلاعات دیباگ

```bash
g++ -std=c++17 -g -O0 -Wall -Wextra -o app main.cpp
```

| پرچم | کار |
|---|---|
| `-g` | جدول نمادها و شمارهٔ خط‌ها را داخل باینری می‌نویسد؛ بدون آن gdb فقط آدرس می‌بیند |
| `-O0` | بهینه‌سازی خاموش؛ متغیرها حذف/ادغام نمی‌شوند و پیمایش گام‌به‌گام قابل‌اعتماد است |
| `-O2` | برای انتشار خوب است، ولی gdb ممکن است متغیری را «optimized out» ببیند |

با `-g` حجم باینری بیشتر می‌شود، پس در نسخهٔ نهایی معمولاً `-g` را با `-O2` ترکیب می‌کنند یا کلاً حذف می‌کنند (همان `RelWithDebInfo` در CMake، جلسهٔ ۴۴).

`examples/01_debug_build.cpp` نشان می‌دهد `assert` در دو حالت چه می‌کند. خروجی واقعی با `-g -O0`:

```
  حالت ساخت: Debug (assert فعال است)
  بهینه‌سازی خاموش است (__OPTIMIZE__ تعریف نشده)
  progress(45, 60) = 75
  attemptsLeft(2)  = 1
  assert(total > 0) رد نشد
```

و همان فایل با `-O2 -DNDEBUG`:

```
  حالت ساخت: Release (NDEBUG تعریف شده، assert حذف می‌شود)
  بهینه‌سازی روشن است (__OPTIMIZE__)
  progress(45, 60) = 75
  attemptsLeft(2)  = 1
  assert(total > 0) رد نشد
```

یعنی `assert` یک ابزار **فقط-دیباگ** است: در Release کلاً حذف می‌شود و هیچ کدی از آن اجرا نمی‌شود.

---

## ۳. اولین جلسهٔ gdb

```bash
gdb ./app
```

```
(gdb) run
(gdb) quit
```

`run` برنامه را اجرا می‌کند و `quit` خارج می‌شود. اگر برنامه آرگومان لازم دارد:

```
(gdb) run --crash
```

یا از بیرون: `gdb --args ./app --crash`.

> **نکتهٔ مهم:** اگر gdb را روی برنامه‌ای اجرا کنید که با `-g` ساخته نشده، همه‌چیز کار می‌کند ولی gdb نمی‌داند کدام خط کد است. در بخش ۶ همین تفاوت را می‌بینیم.

---

## ۴. breakpoint و پیمایش گام‌به‌گام

`examples/02_off_by_one.cpp` دو تابع دارد: `sumAll` درست است و `sumBuggy` آخرین عنصر را جا می‌اندازد. برنامه کرش نمی‌کند؛ فقط عدد غلط می‌دهد:

```
  تعداد نمره‌ها: 4
  sumAll   = 100  (انتظار: 100)
  sumBuggy = 60  (انتظار: 100)
  میانگین درست: 25
  میانگین باگ‌دار: 15
```

برای پیدا کردن علت، مستقیم سراغ تابع مشکوک می‌رویم. این عیناً خروجی اجرای واقعی gdb است:

```
$ gdb -q ./off_by_one
(gdb) break sumBuggy
Breakpoint 1 at 0x1333: file examples/02_off_by_one.cpp, line 19.
(gdb) run
Breakpoint 1, (anonymous namespace)::sumBuggy (values=...) at examples/02_off_by_one.cpp:19
19	    int total = 0;
(gdb) next
20	    for (std::size_t i = 0; i < values.size() - 1; ++i) {
(gdb) print values.size()
$1 = 4
(gdb) print i
$2 = 0
(gdb) next
21	        total += values[i];
(gdb) print total
$3 = 10
(gdb) next
20	    for (std::size_t i = 0; i < values.size() - 1; ++i) {
(gdb) print total
$4 = 10
```

در همین‌جا دو چیز را ببینید:

1. `values.size()` مقدار ۴ دارد، پس آخرین اندیس معتبر ۳ است.
2. شرط حلقه `i < values.size() - 1` است؛ یعنی `i < 3` و اندیس ۳ **هرگز** خوانده نمی‌شود.

دستور `next` از روی فراخوانی تابع رد می‌شود؛ `step` داخل آن می‌رود. `finish` بقیهٔ تابع فعلی را اجرا می‌کند و برمی‌گردد. در ادامه:

```
(gdb) watch total
Hardware watchpoint 2: total

(gdb) continue
Hardware watchpoint 2: total

Old value = 10
New value = 30
(anonymous namespace)::sumBuggy (values=...) at examples/02_off_by_one.cpp:20
20	    for (std::size_t i = 0; i < values.size() - 1; ++i) {
(gdb) print i
$5 = 1
(gdb) print total
$6 = 30
(gdb) info locals
i = 1
total = 30
```

`watch total` یعنی «هر بار مقدار `total` عوض شد، متوقف شو». با `continue` جلو رفتیم و gdb دقیقاً در لحظهٔ تغییر متوقف شد. `info locals` همهٔ متغیرهای محلی همان قاب را نشان می‌دهد.

`print` شکل‌های مفید دیگری هم دارد:

| دستور | نتیجه |
|---|---|
| `print n` | مقدار `n` |
| `print *ptr` | محتوای آدرسی که `ptr` به آن اشاره می‌کند |
| `print arr[2]` | عنصر آرایه |
| `print x + y * 2` | محاسبهٔ عبارت با متغیرهای زنده |
| `print values` | چاپ کل `std::vector` (gdb ۷ به بعد) |
| `ptype total` | نوع متغیر |

---

## ۵. segfault و backtrace

`examples/03_segfault.cpp` یک لیست پیوندی سه‌گره‌ای می‌سازد. تابع درست (`sumSafe`) تا `nullptr` جلو می‌رود؛ تابع باگ‌دار (`sumUntilSentinel`) فرض می‌کند همیشه یک گرهٔ پایانی با مقدار `-1` وجود دارد. اجرای معمولی سالم است و فقط با `--crash` کرش می‌کند تا تست خودکار پروژه نشکند:

```
$ ./segfault
  sumSafe = 27
```

```
$ ./segfault --crash
  sumSafe = 27
  حالت --crash: پیمایش تا sentinel (باگ عامدانه)
Segmentation fault (core dumped)
```

خروجی واقعی gdb:

```
$ gdb -q --args ./segfault --crash
(gdb) run
  sumSafe = 27
  حالت --crash: پیمایش تا sentinel (باگ عامدانه)

Program received signal SIGSEGV, Segmentation fault.
0x000055555555633d in (anonymous namespace)::sumUntilSentinel (head=0x7fffffffd820)
    at examples/03_segfault.cpp:28
28	    while (p->value != -1) {
(gdb) bt
#0  0x000055555555633d in (anonymous namespace)::sumUntilSentinel (head=0x7fffffffd820)
    at examples/03_segfault.cpp:28
#1  0x000055555555650d in main (argc=2, argv=0x7fffffffd9b8) at examples/03_segfault.cpp:46
(gdb) info locals
total = 27
p = 0x0
(gdb) print p
$1 = (const (anonymous namespace)::Node *) 0x0
(gdb) print p->value
Cannot access memory at address 0x0
(gdb) frame 1
#1  0x000055555555650d in main (argc=2, argv=0x7fffffffd9b8) at examples/03_segfault.cpp:46
46	        std::cout << "  sumUntilSentinel = " << sumUntilSentinel(&first) << std::endl;
(gdb) info locals
third = {value = 15, next = 0x0}
second = {value = 8, next = 0x7fffffffd800}
first = {value = 4, next = 0x7fffffffd810}
```

خواندن این خروجی، تمام درس این جلسه است:

1. `SIGSEGV` یعنی برنامه آدرسی را خوانده که مال او نیست.
2. `bt` می‌گوید کجا: خط ۲۸، داخل `sumUntilSentinel`، و این تابع از خط ۴۶ `main` صدا زده شده.
3. `info locals` جواب را می‌دهد: `p = 0x0` و `total = 27`. یعنی مجموع تا گرهٔ سوم (۴+۸+۱۵=۲۷) درست جمع شده و بعد `p` به `nullptr` رسیده.
4. `print p->value` خطای gdb می‌دهد، نه کرش: «دسترسی به حافظه در آدرس 0x0 ممکن نیست».
5. `frame 1` می‌برد به قاب صداکننده؛ آنجا می‌بینیم گرهٔ `third` مقدار `next = 0x0` دارد، پس هیچ گرهٔ `-1`ی وجود ندارد.

**ریشهٔ باگ:** تابع به یک قرارداد تکیه کرده که لیست آن را رعایت نمی‌کند. راه‌حل، پیمایش تا `nullptr` است (`sumSafe`) یا ساختن واقعی گرهٔ پایانی؛ نه اضافه‌کردن `if (p == nullptr) break;` به شکل تصادفی.

---

## ۶. اگر با `-g` کامپایل نکنید

همان برنامه، این بار بدون `-g`:

```
$ gdb -q --args ./segfault --crash
(gdb) run
...
Program received signal SIGSEGV, Segmentation fault.
0x000055555555633d in (anonymous namespace)::sumUntilSentinel((anonymous namespace)::Node const*) ()
(gdb) bt
#0  0x000055555555633d in (anonymous namespace)::sumUntilSentinel((anonymous namespace)::Node const*) ()
#1  0x000055555555650d in main ()
(gdb) info line
No line number information available.
```

نام تابع هنوز هست (چون نمادها در باینری ELF می‌مانند)، ولی شمارهٔ خط، نام متغیرها و `info locals` وجود ندارند: `No line number information available`.

اگر با `-O2` بسازید، اوضاع بدتر هم می‌شود؛ چون `sumUntilSentinel` داخل `main` درون‌خطی (inline) می‌شود و `bt` فقط یک قاب نشان می‌دهد:

```
Program received signal SIGSEGV, Segmentation fault.
0x00005555555553c6 in main ()
#0  0x00005555555553c6 in main ()
```

درس: **برای دیباگ، `-g -O0` بدهید.** اگر رفتار خطا فقط در نسخهٔ بهینه‌شده دیده می‌شود، با `-O2 -g` دیباگ کنید و انتظار «optimized out» داشته باشید.

---

## ۷. جدول دستورهای gdb

| دستور | کوتاه | کار |
|---|---|---|
| `run [args]` | `r` | اجرای برنامه |
| `break file.cpp:42` | `b` | breakpoint روی خط |
| `break funcName` | `b` | breakpoint روی تابع |
| `break file.cpp:42 if i == 3` | — | breakpoint شرطی |
| `next` | `n` | خط بعد، بدون ورود به تابع |
| `step` | `s` | خط بعد، با ورود به تابع |
| `finish` | `fin` | اجرا تا پایان تابع فعلی |
| `continue` | `c` | اجرا تا breakpoint بعدی |
| `print expr` | `p` | چاپ مقدار |
| `info locals` | `i lo` | متغیرهای محلی |
| `info args` | `i ar` | آرگومان‌های تابع |
| `watch expr` | `wa` | توقف هنگام تغییر مقدار |
| `bt` | `bt` | backtrace (پشتهٔ فراخوانی) |
| `frame N` | `f N` | رفتن به قاب شمارهٔ N |
| `list` | `l` | نمایش کد اطراف |
| `info breakpoints` | `i b` | فهرست breakpointها |
| `delete N` | `d N` | حذف breakpoint شمارهٔ N |
| `set var x = 5` | — | تغییر مقدار متغیر در حین اجرا |
| `quit` | `q` | خروج |

برای برنامهٔ چندنخی (جلسهٔ ۴۶) هم `info threads` و `thread N` اضافه می‌شوند.

---

## ۸. کدهای این جلسه

| فایل | موضوع |
|---|---|
| `examples/01_debug_build.cpp` | `-g`، `-O0`، `NDEBUG`، `assert` |
| `examples/02_off_by_one.cpp` | باگ منطقی، breakpoint، `print`، `watch` |
| `examples/03_segfault.cpp` | segfault عامدانه با `--crash`، `bt`، `frame`، `info locals` |
| `exercises/exercise_01.cpp` | تمرین: باگ شمارنده |
| `exercises/exercise_01_solution.cpp` | راه‌حل |

---

## ۹. اشتباهات رایج

1. **دیباگ نسخهٔ بدون `-g`** → هیچ اطلاعات خطی ندارید.
2. **دیباگ با `-O2`** → متغیر «optimized out» می‌شود، ترتیب خط‌ها می‌پرد و تابع درون‌خطی می‌شود.
3. **فراموش‌کردن `run`** → gdb فقط منتظر دستور است، برنامه اجرا نشده.
4. **دستور `next` روی `#include` یا خط اعلان** → ظاهراً هیچ اتفاقی نمی‌افتد؛ طبیعی است.
5. **باور به «کرش در خط X» بدون `bt`** → خط گزارش‌شده ممکن است داخل یک تابع درون‌خطی‌شده یا کد کتابخانه باشد؛ با `bt` مسیر واقعی را ببینید.
6. **بررسی نکردن مقدار متغیرها** → `bt` فقط *کجا* را می‌گوید؛ *چرا* را `print` و `info locals` می‌گویند.
7. **گذاشتن breakpoint روی خط خالی یا `}`** → gdb آن را به نزدیک‌ترین خط اجرایی می‌چسباند و ممکن است گمراه‌کننده باشد.
8. **انتظار تشخیص همهٔ باگ‌های حافظه از gdb** → gdb کرش را می‌گیرد، ولی خواندن یک بایت بیرون آرایه ممکن است کرش نکند. برای این‌ها `-fsanitize=address,undefined` بدهید.
9. **رها کردن core dump بدون بررسی** → `gdb ./app core` همان backtrace را از روی فایل core می‌دهد.
10. **استفاده از `printf` به‌جای `watch`** → چاپ دستی مقدار، خودش باگ را جابه‌جا می‌کند؛ `watch` تمیزتر است.

---

## ۱۰. بهترین شیوه‌ها

- همیشه یک پروفایل دیباگ داشته باشید: `-g -O0 -Wall -Wextra`.
- قبل از gdb، با `-fsanitize=address,undefined` یک بار اجرا کنید؛ خیلی از باگ‌های حافظه همان‌جا لو می‌روند و سریع‌تر از gdb پیدا می‌شوند:

```bash
g++ -std=c++17 -g -fsanitize=address,undefined -o app main.cpp
```

- از `assert` برای ثبت قراردادها استفاده کنید (فقط در Debug).
- برای خطاهای قابل‌بازیابی از استثنا استفاده کنید (جلسهٔ ۲۶)، نه از `assert`.
- خروجی gdb را با `set logging on` ذخیره کنید تا بعداً مقایسه کنید.
- در gdb مدرن `dashboard` یا `tui` (`Ctrl+X` سپس `A`) نمای کد و متغیرها را هم‌زمان نشان می‌دهد.
- با `gdb -batch -ex run -ex bt ./app` می‌توانید دیباگ را در CI هم اجرا کنید.

---

## ۱۱. خلاصه

- `-g` اطلاعات خط و متغیر را اضافه می‌کند؛ بدون آن gdb تقریباً کور است.
- `break` + `run` + `next`/`step` + `print` ابزار اصلی باگ‌های منطقی‌اند.
- `watch` تغییر یک متغیر را رصد می‌کند و مقصر را در لحظهٔ تغییر نشان می‌دهد.
- `bt` مسیر رسیدن به کرش را می‌دهد؛ `frame N` و `info locals` جزئیات هر قاب را.
- segfault تقریباً همیشه یعنی «اشاره‌گر تهی یا آدرس آزادشده»؛ `print p` آن را در یک ثانیه روشن می‌کند.

---

## ۱۲. تمرین‌ها

### تمرین ۱ — پیدا کردن باگ شمارنده (متوسط)

`exercises/exercise_01.cpp` میانگین اعداد مثبت را حساب می‌کند، ولی خروجی‌اش این است:

```
  میانگین اعداد مثبت: inf
  انتظار: 30
```

کرش نمی‌کند، پس باید با gdb علت را پیدا کنید:

```bash
g++ -std=c++17 -g -O0 -Wall -Wextra -o exercise exercises/exercise_01.cpp
gdb ./exercise
```

```
(gdb) break computeAverage
(gdb) run
(gdb) next
(gdb) print total
(gdb) print count
(gdb) watch count
(gdb) continue
```

سه سؤال:

1. چرا `inf` چاپ می‌شود و نه یک عدد؟
2. کدام متغیر تغییر نمی‌کند؟
3. چرا `watch count` هیچ‌وقت متوقف نمی‌شود؟

پاسخ در `exercises/exercise_01_solution.cpp` است: شمارندهٔ `count` افزایش نمی‌یابد، پس تقسیم بر صفر می‌شود. `inf` خروجی تقسیم یک عدد مثبت بر صفر در IEEE 754 است (نه کرش، چون `double` است؛ اگر تقسیم صحیح بود رفتار تعریف‌نشده داشت). راه‌حل `++count` را اضافه می‌کند و در برابر `count == 0` هم محافظت می‌کند. خروجی راه‌حل:

```
  میانگین اعداد مثبت: 30
  انتظار: 30
```

**چالش اضافه:** با `break computeAverage` و `commands`، هر بار ورود به تابع مقدار `total` و `count` را خودکار چاپ کنید.

---

## ۱۳. قدم بعدی

حالا می‌توانید ببینید برنامه *کجا* می‌شکند. جلسهٔ بعد نشان می‌دهد چطور برنامه‌ای بنویسیم که هم‌زمان کار می‌کند و چرا باگ‌های همزمانی بدترین نوع باگ برای دیباگ‌کردن‌اند.
