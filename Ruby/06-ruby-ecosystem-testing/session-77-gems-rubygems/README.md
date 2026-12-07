# جلسه ۷۷ — Gems و RubyGems

## اهداف یادگیری
- RubyGems چیست و ساختار یک gem
- `gem install` / `gem list` / `gem uninstall`
- ساخت gem خودتان با `gem build`
- gemspec فایل
- require و load path
- Gem در عمل: json، csv، date، benchmark

## RubyGems

RubyGems مدیر بستهٔ رسمی Ruby است:

```bash
gem install sinatra       # نصب
gem list                  # لیست همه
gem list sinatra          # جستجوی خاص
gem uninstall sinatra     # حذف
gem update                # به‌روزرسانی
gem contents sinatra      # فایل‌های gem
gem which sinatra         # مسیر require
gem outdated              # gems قدیمی
```

## ساختار یک gem

```
my_gem/
├── lib/
│   ├── my_gem.rb          # entry point
│   └── my_gem/
│       └── version.rb
├── my_gem.gemspec        # spec فایل
├── Gemfile
└── README.md
```

## gemspec

```ruby
Gem::Specification.new do |s|
  s.name        = "my_gem"
  s.version     = "1.0.0"
  s.summary     = "A sample gem"
  s.authors     = ["Your Name"]
  s.files       = Dir["lib/**/*"]
  s.require_paths = ["lib"]
  s.add_dependency "json", "~> 2.0"
  s.add_development_dependency "minitest", "~> 5.0"
end
```

## ساخت و نصب gem محلی

```bash
gem build my_gem.gemspec          # ساخت my_gem-1.0.0.gem
gem install ./my_gem-1.0.0.gem    # نصب محلی
gem contents my_gem               # بررسی فایل‌ها
```

## require و $LOAD_PATH

```ruby
require 'json'              # بارگذاری gem/library
require_relative 'helper'   # فایل محلی نسبت به این فایل
$LOAD_PATH << 'lib'         # افزودن مسیر
require 'my_lib'            # حالا قابل require است
```

## Gems پرکاربرد در دوره

| gem | کاربرد |
|---|---|
| `json` | JSON parse/generate |
| `csv` | CSV processing |
| `date` | تاریخ و زمان |
| `benchmark` | سنجش performance |
| `benchmark-ips` | benchmark دقیق‌تر |
| `minitest` | تست (built-in) |
| `rspec` | تست BDD |
| `sinatra` | وب‌فریم‌ورک سبک |
| `rake` | task runner |

## Demo

`code/main.rb` را اجرا کنید.

## پروژهٔ عملی

`project/PROJECT.md`
