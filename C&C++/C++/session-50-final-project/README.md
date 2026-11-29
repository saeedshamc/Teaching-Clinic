# جلسهٔ ۵۰ — پروژهٔ نهایی: سیستم مدیریت کتابخانه

> ۴۹ جلسه قطعه‌قطعه یاد گرفتیم. این جلسه همان قطعه‌ها را کنار هم می‌گذارد و یک برنامهٔ واقعی می‌سازد: چند فایل، چند لایه، ذخیرهٔ داده روی دیسک، و یک قاعدهٔ سخت — **هیچ `new` یا `delete` خامی در کد نباشد**.

---

## اهداف این جلسه

1. یک برنامه را به لایه‌های مدل، داده، منطق و رابط بشکنید و مسئولیت هر لایه را روشن کنید.
2. مدل داده‌ای بنویسید که شیء نامعتبر نسازد (اعتبارسنجی در سازنده).
3. ذخیره و بازیابی را در یک کلاس جدا (Repository) بگذارید.
4. منطق کسب‌وکار را از منوی کنسولی جدا کنید تا قابل تست باشد.
5. پروژه را با CMake بسازید و بدون هیچ هشدار و بدون مدیریت دستی حافظه تحویل بدهید.

---

## ۱. صورت مسئله

برنامه‌ای کنسولی برای مدیریت کتابخانه:

| قابلیت | معیار پذیرش |
|---|---|
| افزودن کتاب | شناسهٔ یکتا و خودکار، رد کردن ورودی نامعتبر |
| نمایش همه | با وضعیت موجود/امانت |
| جستجوی جزئی با عنوان | بی‌حساس به بزرگی/کوچکی حروف ASCII |
| امانت و بازگرداندن | جلوگیری از امانت دوباره و بازگرداندن کتاب موجود |
| حذف | حذف با شناسه و گزارش موفقیت/شکست |
| مرتب‌سازی بر اساس سال | با `std::sort` و کامپارator |
| ذخیره و بازیابی | دادهٔ یک اجرا در اجرای بعدی برگردد |
| ساخت | `cmake -S . -B build && cmake --build build` بدون هشدار |

---

## ۲. معماری سه‌لایه

```
              +----------------------+
              |   main.cpp (رابط)    |   منو، ورودی، چاپ
              +----------+-----------+
                         |  صدا زدن متدهای منطقی
              +----------v-----------+
              |  Library (منطق)      |   قواعد: افزودن، حذف، جستجو، امانت
              +----------+-----------+
                         |  vector<Book>
              +----------v-----------+
              |  Book (مدل)          |   داده + اعتبارسنجی + قالب ذخیره
              +----------+-----------+
                         ^
              +----------+-----------+
              |  BookRepository      |   فقط فایل: load / save
              +----------------------+
```

| لایه | کلاس | مسئولیت | نباید بداند |
|---|---|---|---|
| مدل | `Book` | داده، اعتبارسنجی، وضعیت امانت، قالب خط فایل | منو، فایل، سیاست برنامه |
| داده | `BookRepository` | خواندن/نوشتن فایل | قواعد کسب‌وکار، چاپ |
| منطق | `Library` | افزودن، حذف، جستجو، امانت، مرتب‌سازی | فایل، `std::cin`/`cout` |
| رابط | `main.cpp` | منو، خواندن ورودی، چاپ، ذخیره در پایان | فرمت فایل، جزئیات مدل |

**چرا این تقسیم‌بندی؟** اگر فردا داده را در SQLite ذخیره کنید، فقط `BookRepository` عوض می‌شود. اگر رابط گرافیکی اضافه کنید، `Library` دست‌نخورده می‌ماند. و مهم‌تر: می‌توانید `Library` را بدون هیچ ورودی کنسولی تست کنید.

---

## ۳. ساختار فایل‌ها

```
session-50-final-project/
├── CMakeLists.txt
├── include/
│   ├── book.h
│   ├── library.h
│   └── repository.h
├── src/
│   ├── book.cpp
│   ├── library.cpp
│   ├── repository.cpp
│   └── main.cpp
├── examples/
│   ├── 01_repository_roundtrip.cpp
│   └── 02_search_and_sort.cpp
└── exercises/
    ├── exercise_01.cpp
    └── exercise_01_solution.cpp
```

هدرها در `include/` و پیاده‌سازی‌ها در `src/` (جلسهٔ ۴۳). همهٔ هدرها `#pragma once` دارند و هیچ‌کدام `using namespace std;` ندارند (جلسهٔ ۴۰).

---

## ۴. لایهٔ مدل: `Book`

`include/book.h`:

```cpp
class Book {
public:
    Book(int id, std::string title, std::string author, int year);
    int id() const noexcept;
    const std::string& title() const noexcept;
    bool isAvailable() const noexcept;
    void borrow();
    void giveBack();
    std::string toLine() const;
    static Book fromLine(const std::string& line);
private:
    int id_{0};
    std::string title_;
    std::string author_;
    int year_{0};
    bool available_{true};
};
```

چهار تصمیم مهم:

1. **اعتبارسنجی در سازنده** (`src/book.cpp`): شناسهٔ مثبت، عنوان و نویسندهٔ غیرخالی، سال در بازهٔ ۱۰۰۰ تا ۲۱۰۰، و نبود کاراکتر `|`. اگر ورودی خراب باشد، `std::invalid_argument` پرتاب می‌شود. شیء نامعتبر وجود ندارد؛ بقیهٔ لایه‌ها می‌توانند به این قرارداد تکیه کنند.
2. **`borrow()` و `giveBack()` وضعیت را نگه می‌دارند**: امانت دوباره یا بازگرداندن کتاب موجود، `std::logic_error` می‌دهد. این همان «حفظ ثابت (invariant)» جلسهٔ ۱۳ است.
3. **`const noexcept` برای getterها** (جلسهٔ ۴۱): خواندن وضعیت نباید شیء را تغییر دهد و نباید استثنا بدهد.
4. **`toLine`/`fromLine`** جفت‌اند: قالب ذخیره در همان کلاسی است که داده را می‌شناسد. `fromLine` هم عضو `static` است و به اعضای خصوصی دسترسی دارد، پس می‌تواند `available_` را بعد از ساخت تنظیم کند.

قالب خط: `id|title|author|year|available`

```
1|C++ Primer|Stanley Lippman|2013|1
```

`fromLine` با `find('|')` تکه‌تکه می‌کند (بدون کتابخانهٔ جانبی) و اگر تعداد فیلدها ۵ نبود، استثنا می‌دهد.

---

## ۵. لایهٔ داده: `BookRepository`

```cpp
class BookRepository {
public:
    explicit BookRepository(std::string filePath);
    std::vector<Book> load() const;
    bool save(const std::vector<Book>& books) const;
private:
    std::string filePath_;
};
```

- `load()` اگر فایل نباشد **لیست خالی** می‌دهد (اجرای اول) و اگر خطی خراب باشد `std::runtime_error` با شمارهٔ خط. سکوت کردن در برابر دادهٔ خراب بدترین انتخاب است.
- `save()` با `std::ios::trunc` می‌نویسد و در پایان `static_cast<bool>(output)` برمی‌گرداند تا خطای نوشتن (مثلاً نبود دسترسی) گم نشود.
- هیچ `new`/`delete`ی نیست: `std::ifstream`/`std::ofstream` با RAII خودشان بسته می‌شوند (جلسات ۳۸ و ۳۹).

---

## ۶. لایهٔ منطق: `Library`

```cpp
int addBook(const std::string& title, const std::string& author, int year);
bool removeBook(int id);
const Book* findById(int id) const;
std::vector<Book> findByTitle(const std::string& query) const;
std::vector<Book> sortedByYear() const;
bool lend(int id);
bool returnBook(int id);
```

نکته‌های پیاده‌سازی:

1. **شناسهٔ یکتا**: `nextId_` در سازنده از `max(id) + 1` محاسبه می‌شود، پس بعد از بازیابی از فایل شناسه‌ها تکرار نمی‌شوند.
2. **حذف با erase-remove idiom** (جلسهٔ ۳۴):

```cpp
const auto it = std::remove_if(books_.begin(), books_.end(),
                               [id](const Book& book) { return book.id() == id; });
if (it == books_.end()) return false;
books_.erase(it, books_.end());
```

3. **جستجوی بی‌حساس به حروف**: نسخهٔ کوچک‌شدهٔ متن و پرس‌وجو با `std::transform` و `std::tolower`، بعد `find`. توجه: `tolower` روی `unsigned char` صدا زده می‌شود؛ صدا زدنش با `char` منفی رفتار تعریف‌نشده دارد.
4. **`findById` اشاره‌گر ثابت برمی‌گرداند**، نه کپی. عمرش به عمر `Library` بسته است — همان قاعدهٔ «مالکیت را روشن کن».
5. **`lend`/`returnBook`** فقط پیدا کردن و صدا زدن متد مدل‌اند؛ قواعد در `Book` می‌مانند، نه دوباره‌نویسی.

---

## ۷. لایهٔ رابط: `main.cpp`

```cpp
const std::string path = (argc > 1) ? argv[1] : "library_data.txt";
const library::BookRepository repository(path);

std::vector<library::Book> loaded;
try {
    loaded = repository.load();
} catch (const std::exception& error) {
    std::cout << "  خطا در خواندن داده: " << error.what() << "\n";
}

library::Library library(std::move(loaded));
```

- مسیر فایل از آرگومان خط فرمان گرفته می‌شود تا تست و دموی خودکار ممکن باشد.
- `try/catch` دور کل `switch` است: هر استثنای مدل (سال نامعتبر، امانت دوباره) به پیام کاربر تبدیل می‌شود و برنامه نمی‌میرد.
- `readInt` ورودی نامعتبر را `-1` می‌کند و به `default` منو می‌رسد؛ هیچ‌جا `std::cin >> int` بدون بررسی نیست.
- در پایان، صرف‌نظر از مسیر خروج، داده ذخیره می‌شود.

---

## ۸. ساخت و اجرا

با CMake (همان روش جلسهٔ ۴۴):

```bash
cmake -S . -B build
cmake --build build            # لینوکس/مک
cmake --build build --config Release   # ویندوز با مولد Visual Studio
./build/library_app            # لینوکس/مک
./build/Release/library_app.exe        # ویندوز
```

یا مستقیم با g++:

```bash
g++ -std=c++17 -Wall -Wextra -Wpedantic -Iinclude \
    src/main.cpp src/book.cpp src/library.cpp src/repository.cpp -o library_app
./library_app my_library.txt
```

`CMakeLists.txt`:

```cmake
add_executable(library_app
    src/main.cpp src/book.cpp src/library.cpp src/repository.cpp)
target_include_directories(library_app PRIVATE ${CMAKE_CURRENT_SOURCE_DIR}/include)
target_compile_options(library_app PRIVATE
    $<$<COMPILE_LANG_AND_ID:CXX,GNU,Clang>:-Wall -Wextra -Wpedantic>)
```

خروجی واقعی ساخت روی ویندوز (CMake 4.2.3، مولد Visual Studio 18 2026، MSVC 19.51):

```
-- Check for working CXX compiler: .../cl.exe - skipped
-- Detecting CXX compile features - done
-- Configuring done (3.0s)
-- Generating done (0.1s)
-- Build files have been written to: .../session-50-final-project/build
  main.cpp
  book.cpp
  library.cpp
  repository.cpp
  library_app.vcxproj -> ...\build\Release\library_app.exe
```

---

## ۹. اجرای واقعی

برنامه با ورودی هدایت‌شده اجرا شد: سه کتاب افزوده، همه نمایش داده شد، کتاب دوم امانت گرفت، جستجوی `effective` انجام شد و لیست بر اساس سال مرتب شد. خروجی واقعی (برای خوانایی، بلوک‌های تکراری منو در این نمایش حذف شده‌اند؛ هر دستور در اجرای واقعی منو را دوباره چاپ می‌کند):

```
  کتابخانه با 0 کتاب از /tmp/library_data.txt بارگذاری شد

  --- منوی کتابخانه ---
  1) افزودن کتاب
  ...
  انتخاب:   عنوان:   نویسنده:   سال انتشار:   اضافه شد با شناسهٔ 1
  انتخاب:   عنوان:   نویسنده:   سال انتشار:   اضافه شد با شناسهٔ 2
  انتخاب:   عنوان:   نویسنده:   سال انتشار:   اضافه شد با شناسهٔ 3
  انتخاب:   [1] C++ Primer — Stanley Lippman (2013) موجود
  [2] Effective Modern C++ — Scott Meyers (2014) موجود
  [3] Clean Code — Robert Martin (2008) موجود
  انتخاب:   شناسهٔ کتاب:   امانت داده شد
  انتخاب:   بخشی از عنوان:   [2] Effective Modern C++ — Scott Meyers (2014) امانت داده شده
  انتخاب:   [3] Clean Code — Robert Martin (2008) موجود
  [1] C++ Primer — Stanley Lippman (2013) موجود
  [2] Effective Modern C++ — Scott Meyers (2014) امانت داده شده
  انتخاب:   ذخیره شد در /tmp/library_data.txt
```

محتوای فایل ذخیره‌شده:

```
1|C++ Primer|Stanley Lippman|2013|1
2|Effective Modern C++|Scott Meyers|2014|0
3|Clean Code|Robert Martin|2008|1
```

اجرای دوم، فقط برای دیدن بازیابی (خروجی کامل واقعی):

```
  کتابخانه با 3 کتاب از /tmp/library_data.txt بارگذاری شد

  --- منوی کتابخانه ---
  1) افزودن کتاب
  2) نمایش همه
  3) جستجو با عنوان
  4) امانت گرفتن
  5) بازگرداندن
  6) حذف
  7) نمایش مرتب بر اساس سال
  0) خروج
  انتخاب:   [1] C++ Primer — Stanley Lippman (2013) موجود
  [2] Effective Modern C++ — Scott Meyers (2014) امانت داده شده
  [3] Clean Code — Robert Martin (2008) موجود

  --- منوی کتابخانه ---
  1) افزودن کتاب
  2) نمایش همه
  3) جستجو با عنوان
  4) امانت گرفتن
  5) بازگرداندن
  6) حذف
  7) نمایش مرتب بر اساس سال
  0) خروج
  انتخاب:   ذخیره شد در /tmp/library_data.txt
```

سه چیز تأیید شد: داده در اجرای دوم برگشت، وضعیت «امانت داده شده» حفظ شد، و شناسه‌ها دست‌نخورده ماندند.

---

## ۱۰. کدهای این جلسه

| فایل | موضوع |
|---|---|
| `include/book.h`، `src/book.cpp` | مدل، اعتبارسنجی، قالب خط |
| `include/repository.h`، `src/repository.cpp` | ذخیره و بازیابی فایل |
| `include/library.h`، `src/library.cpp` | جستجو، حذف، امانت، مرتب‌سازی |
| `src/main.cpp` | منوی کنسولی و مدیریت استثنا |
| `examples/01_repository_roundtrip.cpp` | چرخهٔ نوشتن و خواندن مستقل |
| `examples/02_search_and_sort.cpp` | جستجوی جزئی و مرتب‌سازی |
| `exercises/exercise_01.cpp` | تمرین: جستجو با نویسنده و حذف |
| `exercises/exercise_01_solution.cpp` | راه‌حل |

---

## ۱۱. اشتباهات رایج در پروژه‌های این‌اندازه

1. **همه‌چیز در `main.cpp`** → منطق قابل تست نیست و هر تغییر رابط، منطق را به خطر می‌اندازد.
2. **اعتبارسنجی در منو به‌جای مدل** → با ورودی دیگری (فایل، تست) قاعده دور زده می‌شود.
3. **`new`/`delete` برای کتاب‌ها** → بدون دلیل. `std::vector<Book>` همهٔ مدیریت را انجام می‌دهد.
4. **اشاره‌گر به عنصر `vector` بعد از `push_back`** → `vector` ممکن است حافظه را جابه‌جا کند و اشاره‌گر قبلی dangling شود. مدت عمر اشاره‌گر را کوتاه نگه دارید.
5. **ذخیرهٔ شمارهٔ خط شناسه به‌جای شناسه** → بعد از بازیابی و حذف، شناسه‌ها تکراری می‌شوند.
6. **`std::getline` بعد از `std::cin >> x`** → کاراکتر `\n` باقی می‌ماند و خط بعدی خالی خوانده می‌شود. در این پروژه همه‌چیز `getline` است و `stoi` تبدیل را انجام می‌دهد.
7. **ننوشتن `filePath_` با `std::move`** → کپی بی‌دلیل رشته.
8. **نادیده‌گرفتن خطای باز کردن فایل در `save`** → کاربر فکر می‌کند ذخیره شده، ولی نشده.
9. **فایل داده داخل Git** → `.gitignore` این پروژه `library_data.txt` را نادیده می‌گیرد.
10. **افزودن فایل جدید به `add_executable` فراموش شود** → خطای لینک `undefined reference` (جلسهٔ ۴۴).

---

## ۱۲. گام‌های توسعهٔ بعدی

پروژه عمداً کوچک مانده است. ایده‌هایی برای تمرین واقعی:

| ایده | چیزی که تمرین می‌شود |
|---|---|
| ذخیره در فایل باینری | `fstream` باینری (جلسهٔ ۳۹) |
| چند نسخه از کتاب (کپی‌های فیزیکی) | `std::map<int, int>` موجودی |
| اعتبارسنجی سال با `std::chrono` | تاریخ واقعی (جلسهٔ ۴۹) |
| گزارش خطا با `std::optional` به‌جای استثنا | `optional` (جلسهٔ ۴۹) |
| دستورهای خط فرمان (`add`, `list`, `search`) | `argv` و دیسپچ بدون منو |
| تست واحد `Library` | جداسازی کامل منطق از رابط |
| ذخیرهٔ اتمی (نوشتن در فایل موقت و rename) | مدیریت خطای فایل |

---

## ۱۳. تمرین‌ها

### تمرین ۱ — جستجو با نویسنده و حذف (متوسط)

`exercises/exercise_01.cpp` یک نسخهٔ کوچک‌شده از `Library` است. دو تابع ناقص‌اند:

```
  نویسندهٔ "meyers":
  (خالی)
  حذف شناسهٔ 3: انجام نشد
  کتاب‌های باقی‌مانده:
  1: C++ Primer — Stanley Lippman
  2: Effective Modern C++ — Scott Meyers
  3: Clean Code — Robert Martin
```

1. `findByAuthor`: جستجوی جزئی و بی‌حساس به حروف با `containsIgnoreCase`.
2. `removeById`: حذف با erase-remove idiom و برگرداندن `true`/`false`.

خروجی راه‌حل:

```
  نویسندهٔ "meyers":
    2: Effective Modern C++ — Scott Meyers
  حذف شناسهٔ 3: انجام شد
  کتاب‌های باقی‌مانده:
    1: C++ Primer — Stanley Lippman
    2: Effective Modern C++ — Scott Meyers
```

**چالش پروژه‌ای:** همین دو قابلیت را به پروژهٔ اصلی اضافه کنید — `findByAuthor` به `Library` و گزینهٔ ۸ در منو. سپس `findByTitle` و `findByAuthor` را در یک تابع `search(query, field)` ادغام کنید تا کد تکرار نشود.

---

## ۱۴. پایان دوره

| جلسه | مهارتی که اضافه شد |
|---|---|
| ۱–۶ | نوشتن، کامپایل، ورودی/خروجی، شرط و حلقه |
| ۷–۱۱ | تابع، مرجع و اشاره‌گر، `vector`، `string`، حافظهٔ پویا |
| ۱۲–۲۳ | کلاس، کپسوله‌سازی، سازنده/مخرب، عملگر، وراثت، چندریختی |
| ۲۴–۲۶ | قالب‌ها و استثنا |
| ۲۷–۳۵ | کانتینرها، تکرارگرها، الگوریتم‌ها، لامبدا |
| ۳۶–۳۹ | smart pointer، move، RAII، فایل |
| ۴۰–۴۴ | namespace، `const`، cast، پروژهٔ چندفایلی، CMake |
| ۴۵–۴۹ | دیباگ با gdb، همزمانی، الگوهای طراحی، C++ مدرن |
| ۵۰ | ترکیب همه در یک برنامهٔ واقعی |

**معیار نهایی دوره:**

| شرط | وضعیت |
|---|---|
| ساخت با CMake | ✅ `cmake -S . -B build` و `--build build --config Release` |
| افزودن، جستجو، حذف، امانت، بازگرداندن | ✅ در `Library` و منو |
| ذخیره و بازیابی بعد از اجرای مجدد | ✅ ۳ کتاب و وضعیت امانت برگشتند |
| بدون هشدار با `-Wall -Wextra -Wpedantic` | ✅ GCC 15.2 (و MSVC بدون هشدار) |
| بدون `new`/`delete` خام | ✅ صفر مورد در `src/` |

### قدم بعدی شما

1. یکی از گام‌های بخش ۱۲ را انتخاب و پیاده کنید؛ بهترین تمرین، تغییر یک پروژهٔ کارکننده است.
2. تست واحد بنویسید (GoogleTest یا یک `assert` ساده در `main` تست).
3. سراغ موضوعات بعدی بروید: `concepts` و `ranges` در C++20، شبکه با Boost.Asio، یا گرافیک با Qt/SFML.

دوره تمام شد — اما کدی که نوشتید تازه شروع کار است.
