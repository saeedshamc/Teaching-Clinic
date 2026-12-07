# SYLLABUS — دورهٔ Ruby

دورهٔ ۱۱۰ جلسه‌ای آموزش Ruby — از نصب تا پروژه‌های واقعی.
ساختار هر جلسه مطابق دورهٔ Lua است: README فارسی + کد اجراشونده + تمرین + پاسخ + پروژه.

## ساختار هر جلسه

```
session-XX-name/
├── README.md            # طرح درس: اهداف، پیش‌نیاز، تئوری، کد، نکات
├── code/                # کدهای جلسه (main.lua → main.rb)
│   └── main.rb          # فایل اصلی — با مارکر SESSIONXX-OK تمام می‌شود
├── exercises/
│   └── EXERCISES.md     # تمرین‌ها (آسان/متوسط/سخت)
├── solutions/
│   └── SOLUTIONS.md     # پاسخ تمرین‌ها
└── project/
    ├── PROJECT.md       # صورت مسئلهٔ پروژهٔ عملی
    └── solution/        # پاسخ پروژه
```

## فازها و جلسات

### فاز ۰ — Setup (جلسات ۱–۳)
| جلسه | موضوع |
|---|---|
| ۱ | معرفی Ruby و کاربردها |
| ۲ | نصب Ruby (Windows/Linux/Mac) |
| ۳ | اولین اسکریپت و irb |

### فاز ۱ — مبانی و Core (جلسات ۴–۲۰، ۱۷ جلسه)
| جلسه | موضوع |
|---|---|
| ۴ | Types: nil, true/false, Integer, Float, String, Symbol, Array, Hash, Range |
| ۵ | Strings و interpolation |
| ۶ | Symbols و frozen |
| ۷ | Arrays — ایجاد و دسترسی |
| ۸ | Hashes — ایجاد و دسترسی |
| ۹ | Ranges — inclusive/exclusive/endless |
| ۱۰ | Conditionals: if, unless, case, ternary |
| ۱۱ | Loops: while, until, times, upto, step |
| ۱۲ | Methods — تعریف و فراخوانی |
| ۱۳ | Procs و Lambdas |
| ۱۴ | Blocks — yield، &block، custom iterators |
| ۱۵ | Enumerables — include Enumerable |
| ۱۶ | Exceptions — raise/rescue/ensure |
| ۱۷ | Regex — match، capture، lookahead |
| ۱۸ | IO — File، Dir، STDIN/OUT/ERR |
| ۱۹ | JSON، YAML، CSV |
| ۲۰ | مرور فاز ۱ + capstone (Task Manager CLI) |

### فاز ۲ — Blocks و Enumerable (جلسات ۲۱–۳۵، ۱۵ جلسه)
| جلسه | موضوع |
|---|---|
| ۲۱ | yield و blocks |
| ۲۲ | block_given? و pass block |
| ۲۳ | Procs و Lambdas |
| ۲۴ | Closures و binding |
| ۲۵ | curry و partial application |
| ۲۶ | Enumerable module |
| ۲۷ | map/select/reject/reduce عمیق |
| ۲۸ | find, detect, any?, all?, none? |
| ۲۹ | group_by, partition, chunk_while |
| ۳۰ | sort_by, min_by, max_by |
| ۳۱ | zip, flatten, compact, uniq |
| ۳۲ | each_with_index, each_with_object |
| ۳۳ | Lazy enumerators |
| ۳۴ | fibers و generators |
| ۳۵ | مرور + capstone enumeration |

### فاز ۳ — OOP (جلسات ۳۶–۵۵، ۲۰ جلسه)
| جلسه | موضوع |
|---|---|
| ۳۶ | Classes و objects |
| ۳۷ | attr_accessor, attr_reader, attr_writer |
| ۳۸ | initialize و new |
| ۳۹ | Inheritance و super |
| ۴۰ | Method lookup و ancestors |
| ۴۱ | Modules و include |
| ۴۲ | extend و prepend |
| ۴۳ | Mixins و concerns |
| ۴۴ | Namespaces و constants |
| ۴۵ | Class methods vs instance methods |
| ۴۶ | method_missing و respond_to? |
| ۴۷ | define_method و send |
| ۴۸ | Comparable و ==, <, > |
| ۴۹ | Enumerable module پیاده‌سازی |
| ۵۰ | Operator overloading |
| ۵۱ | Singleton pattern |
| ۵۲ | Factory و Builder patterns |
| ۵۳ | Decorator و Adapter patterns |
| ۵۴ | Capstone: class hierarchy |
| ۵۵ | مرور OOP و anti-patterns |

### فاز ۴ — Core و Stdlib پیشرفته (جلسات ۵۶–۷۵، ۲۰ جلسه)
*توجه: IO، File، JSON، YAML، CSV، Regex و Exceptions مقدماتی در جلسات ۱۶–۱۹ پوشش داده شدند.*
| جلسه | موضوع |
|---|---|
| ۵۶ | Time و Date/DateTime |
| ۵۷ | String scanning و sub/gsub عمیق |
| ۵۸ | Marshal و serialization |
| ۵۹ | Exception handling عمیق و error patterns |
| ۶۰ | Custom exceptions پیشرفته |
| ۶۱ | raise, catch/throw الگوها |
| ۶۲ | Benchmark و profiling |
| ۶۳ | Debug با byebug/pry |
| ۶۴ | FileUtils و directories عمیق |
| ۶۵ | Dir و globbing عمیق |
| ۶۶ | ENV و ARGV و CLI args |
| ۶۷ | Logger و logging |
| ۶۸ | Capstone: config parser |
| ۶۹ | Capstone: log analyzer |
| ۷۰ | Capstone: CSV + JSON processor |
| ۷۱ | Capstone: URL shortener backend |
| ۷۲ | Capstone: markdown parser |
| ۷۳ | Capstone: JSONPath/query |
| ۷۴ | Capstone: mini ORM |
| ۷۵ | مرور stdlib |

### فاز ۵ — اکوسیستم و تست (جلسات ۷۶–۹۵، ۲۰ جلسه)
| جلسه | موضوع |
|---|---|
| ۷۶ | Bundler و Gemfile |
| ۷۷ | Gems و rubygems |
| ۷۸ | Minitest intro |
| ۷۹ | Minitest assertions |
| ۸۰ | Minitest mocks/stubs |
| ۸۱ | RSpec intro |
| ۸۲ | RSpec describe/context/it |
| ۸۳ | RSpec matchers |
| ۸۴ | RSpec mocks/doubles |
| ۸۵ | Sinatra intro |
| ۸۶ | Sinatra routes و params |
| ۸۷ | Rails intro (MVC) |
| ۸۸ | Rails models و ActiveRecord |
| ۸۹ | Rails controllers و views |
| ۹۰ | Metaprogramming: define_method |
| ۹۱ | Metaprogramming: method_missing |
| ۹۲ | Metaprogramming: instance_eval |
| ۹۳ | Performance و optimization |
| ۹۴ | Capstone: CLI tool با gems |
| ۹۵ | مرور اکوسیستم |

### فاز ۶ — پروژه‌های نهایی (جلسات ۹۶–۱۱۰، ۱۵ جلسه)
| جلسه | موضوع |
|---|---|
| ۹۶ | پروژه ۱: Task Manager CLI |
| ۹۷ | پروژه ۲: Markdown→HTML converter |
| ۹۸ | پروژه ۳: IRC bot |
| ۹۹ | پروژه ۴: Static site generator |
| ۱۰۰ | پروژه ۵: Game (terminal-based) |
| ۱۰۱ | پروژه ۶: REST API با Sinatra |
| ۱۰۲ | پروژه ۷: Ruby gem structure |
| ۱۰۳ | پروژه ۸: DSL builder |
| ۱۰۴ | پروژه ۹: Parser generator |
| ۱۰۵ | پروژه ۱۰: Redis client (socket) |
| ۱۰۶ | پروژه ۱۱: WebSocket client |
| ۱۰۷ | پروژه ۱۲: TUI با curses |
| ۱۰۸ | پروژه ۱۳: Game engine core |
| ۱۰۹ | پروژه ۱۴: Distributed task queue |
| ۱۱۰ | پروژه ۱۵: Capstone نهایی — Personal Assistant |

**مجموع: ۱۱۰ جلسه**

## پیش‌نیازها
- آشنایی مقدماتی با هر زبان برنامه‌نویسی

## نکات اجرا
- Ruby با `ruby file.rb` اجرا می‌شود
- interactive mode با `irb`
- تست با `ruby -c file.rb` (syntax check)
