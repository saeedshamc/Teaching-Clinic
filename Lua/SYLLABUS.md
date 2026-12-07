# دورهٔ کامل زبان Lua — طرح درس

دورهٔ جامع آموزش زبان **Lua 5.4** از صفر تا پیشرفته، با تمرین و پروژهٔ عملی در هر جلسه.

## ساختار هر جلسه

```
session-XX-name/
├── README.md              # طرح درس کامل فارسی
├── code/main.lua          # کد اجراشوندهٔ درس
├── exercises/EXERCISES.md # تمرین‌ها (آسان/متوسط/سخت)
├── solutions/SOLUTIONS.md # پاسخ تمرین‌ها
└── project/PROJECT.md     # صورت مسئلهٔ پروژه
    └── solution/          # پاسخ پروژه
```

## فازها و جلسات

### فاز ۰ — Setup (جلسات ۱–۳)
| جلسه | موضوع |
|---|---|
| ۱ | معرفی Lua و کاربردها (بازی، اسکریپت، embed) |
| ۲ | نصب Lua روی Windows/Mac/Linux + راه‌اندازی REPL |
| ۳ | اولین اسکریپت + اجرای فایل + خطاهای syntax |

### فاز ۱ — مبانی (جلسات ۴–۲۰، ۱۷ جلسه)
| جلسه | موضوع |
|---|---|
| ۴ | انواع داده: nil, boolean, number, string |
| ۵ | متغیرها و scope (local/global) |
| ۶ | عملگرها (حسابی، مقایسه‌ای، منطقی) |
| ۷ | Stringها: concat, len, indexing |
| ۸ | String library: upper/lower/sub/format/find/rep |
| ۹ | Numberها: integer vs float، math library |
| ۱۰ | Boolean و nil و truthiness |
| ۱۱ | if/elseif/else |
| ۱۲ | while و repeat/until |
| ۱۳ | for عددی (numeric for) |
| ۱۴ | for جنریک (generic for) و ipairs/pairs |
| ۱۵ | break و goto |
| ۱۶ | جدول‌محوری: table به‌عنوان آرایه |
| ۱۷ | table به‌عنوان dictionary/hash |
| ۱۸ | table library: insert/remove/concat/sort/unpack |
| ۱۹ | Nested tables و mixed structures |
| ۲۰ | Capstone: Book Manager |

### فاز ۲ — توابع و Coroutineها (جلسات ۲۱–۳۵، ۱۵ جلسه)
| جلسه | موضوع |
|---|---|
| ۲۱ | تعریف تابع، پارامترها، return |
| ۲۲ | چند return value و multi-assign |
| ۲۳ | first-class functions و anonymous functions |
| ۲۴ | Closures و upvalues |
| ۲۵ | Varargs (...) |
| ۲۶ | توابع به‌عنوان آرگومان (callback, map, filter) |
| ۲۷ | Coroutine چیست و چرا |
| ۲۸ | coroutine.create/resume/yield/status |
| ۲۹ | coroutine.wrap و error propagation |
| ۳۰ | Coroutine producer/consumer pattern |
| ۳۱ | Coroutine به‌عنوان iterator |
| ۳۲ | Thread safety و debug coroutine |
| ۳۳ | Capstone: Generator + Parser |
| ۳۴ | Capstone: Async file processor |
| ۳۵ | مرور و جمع‌بندی توابع |

### فاز ۳ — OOP با Metatables (جلسات ۳۶–۵۵، ۲۰ جلسه)
| جلسه | موضوع |
|---|---|
| ۳۶ | Metatable چیست و چرا |
| ۳۷ | __index برای خواندن property |
| ۳۸ | __newindex برای نوشتن property |
| ۳۹ | __call برای صدا زدن object |
| ۴۰ | __tostring و __metatable |
| ۴۱ | __add/__sub/__mul/__div (operator overload) |
| ۴۲ | __concat/__len/__eq/__lt/__le |
| ۴۳ | __pairs/__ipairs (custom iteration) |
| ۴۴ | ساخت کلاس با metatable (constructor) |
| ۴۵ | Inheritance با metatable |
| ۴۶ | Polymorphism و method dispatch |
| ۴۷ | Encapsulation با closures |
| ۴۸ | Abstract/base class pattern |
| ۴۹ | Multiple inheritance (mixin) |
| ۵۰ | Capstone: Shape hierarchy |
| ۵۱ | Capstone: Game Entity system |
| ۵۲ | Capstone: Plugin architecture |
| ۵۳ | الگوهای OO: Factory, Singleton, Observer |
| ۵۴ | الگوهای OO: Strategy, Decorator, Adapter |
| ۵۵ | مرور OOP وanti-patterns |

### فاز ۴ — کتابخانه استاندارد و I/O (جلسات ۵۶–۷۵، ۲۰ جلسه)
| جلسه | موضوع |
|---|---|
| ۵۶ | require و ماژول‌ها (package.path) |
| ۵۷ | ساخت ماژول و return table |
| ۵۸ | package.loaded و caching |
| ۵۹ | io library: فایل خواندن/نوشتن |
| ۶۰ | io.lines و فایل‌های بزرگ |
| ۶۱ | os library: زمان، تاریخ، execute |
| ۶۲ | string.format پیشرفته و pattern matching |
| ۶۳ | Pattern matching: captures و quantifiers |
| ۶۴ | utf8 library |
| ۵۵ | bit32 و bitwise operators (Lua 5.3+) |
| ۶۶ | table.sort با comparator |
| ۶۷ | debug library برای توسعه |
| ۶۸ | error handling: pcall/xpcall |
| ۶۹ | error objects و stack traces |
| ۷۰ | assert و error propagation |
| ۷۱ | Capstone: Config parser |
| ۷۲ | Capstone: Log analyzer |
| ۷۳ | Capstone: CSV processor |
| ۷۴ | Capstone: JSON parser (manual) |
| ۷۵ | مرور stdlib |

### فاز ۵ — اکوسیستم و تست (جلسات ۷۶–۹۵، ۲۰ جلسه)
| جلسه | موضوع |
|---|---|
| ۷۶ | LuaRocks چیست و نصب پکیج |
| ۷۷ | busted: فریمورک تست |
| ۷۸ | Unit test با busted (describe/it) |
| ۷۹ | Mock و stub با luassert |
| ۸۰ | Integration test و fixture |
| ۸۱ | LÖVE2D مقدمه (game framework) |
| ۸۲ | LÖVE2D: game loop و graphics |
| ۸۳ | LÖVE2D: input و physics |
| ۸۴ | Embedding Lua در C (lua_State) |
| ۸۵ | C API: push/pop، call، registry |
| ۸۶ | Capstone: CLI tool با argparse-like |
| ۸۷ | Capstone: REST client با luasocket |
| ۸۸ | Capstone: Game score manager (LÖVE) |
| ۸۹ | Capstone: Plugin system برای app |
| ۹۰ | Capstone: Text adventure game |
| ۹۱ | Performance: benchmark و hotspot |
| ۹۲ | GC و memory management |
| ۹۳ | Profiling با debug.sethook |
| ۹۴ | بهینه‌سازی: local caching، table prealloc |
| ۹۵ | مرور performance |

### فاز ۶ — پروژه‌های نهایی (جلسات ۹۶–۱۱۰، ۱۵ جلسه)
| جلسه | موضوع |
|---|---|
| ۹۶ | پروژه ۱: Task Manager CLI |
| ۹۷ | پروژه ۲: Markdown to HTML converter |
| ۹۸ | پروژه ۳: IRC bot |
| ۹۹ | پروژه ۴: Static site generator |
| ۱۰۰ | پروژه ۵: Tower Defense (LÖVE) |
| ۱۰۱ | پروژه ۶: REST API با lapis/pegasus |
| ۱۰۲ | پروژه ۷: Neovim plugin (Lua) |
| ۱۰۳ | پروژه ۸: Roblox-style OOP framework |
| ۱۰۴ | پروژه ۹: Compiled Lua bytecode analyzer |
| ۱۰۵ | پروژه ۱۰: Redis client protocol |
| ۱۰۶ | پروژه ۱۱: WebSocket client |
| ۱۰۷ | پروژه ۱۲: Terminal UI (TUI) با notcurses |
| ۱۰۸ | پروژه ۱۳: Game engine core (LÖVE) |
| ۱۰۹ | پروژه ۱۴: Distributed task queue |
| ۱۱۰ | پروژه ۱۵: Capstone نهایی — Personal Assistant |

**مجموع: ۱۱۰ جلسه**

## پیش‌نیازها
- آشنایی مقدماتی با هر زبان برنامه‌نویسی
- Lua 5.4 نصب شده (یا LuaJIT 2.1)

## نکات اجرا
```bash
lua code/main.lua        # اجرای اسکریپت
lua -i code/main.lua     # REPL بعد از اجرا
luac -p code/main.lua    # بررسی syntax
lua -e "print('hi')"     # یک‌خطی
```
