# جلسه ۱ — معرفی Ruby و کاربردها

## اهداف یادگیری
- Ruby چیست و چرا ساخته شد
- کاربردهای Ruby در دنیای واقعی
- فلسفهٔ طراحی Ruby ("لذت‌بخش بودن")
- نقشهٔ راه دوره

## Ruby چیست؟

Ruby یک زبان برنامه‌نویسی پویا (dynamic)، شیءگرا و سطح‌بالاست که در سال ۱۹۹۵ توسط Yukihiro "Matz" Matsumoto در ژاپن ساخته شد. نام Ruby از یک گوهر/monthstone گرفته شده — نام واقعی یک گوهرtradition در استرالیا.

### ویژگی‌های کلیدی

| ویژگی | توضیح |
|---|---|
| **Dynamic typing** | نوع متغیر در runtime تعیین می‌شود |
| **Everything is an object** | حتی اعداد و رشته‌ها object هستند |
| **Blocks** | ساختار قدرتمند برای iteration و abstraction |
| **Metaprogramming** | کد می‌تواند کد بنویسد |
| **Convention over configuration** | قراردادها از پیکربندی مهم‌ترند |
| **Duck typing** | "اگر مانند اردک راه می‌رود و صدا می‌دهد، اردک است" |

### چرا Ruby؟

```ruby
# سادگی و خوانایی — کد تقریباً انگلیسی است
names = ["Alice", "Bob", "Charlie"]
adults = names.select { |name| name.length > 3 }
puts adults.inspect  # => ["Alice", "Charlie"]
```

## کاربردهای Ruby

### ۱. Web Development — Ruby on Rails
Rails ( ساخته‌شده با Ruby) انقلابی در web development ایجاد کرد:
- **GitHub** — ساخته‌شده با Rails
- **Shopify** — بزرگ‌ترین پلتفرم e-commerce
- **Airbnb** — marketplace leading
- **Basecamp** — ابزار مدیریت پروژه
- **Dribbble** — designer community

### ۲. DevOps و Automation
- **Chef, Puppet, Vagrant** — infrastructure automation
- **Jekyll** — static site generator
- **Hugo alternative** — با theme های Ruby

### ۳. Testing و QA
- **RSpec** — testing framework استاندارد
- **Cucumber** — BDD
- **Capybara** — integration testing

### ۴. Game Development
- **Gosu** — 2D game framework
- **RubyGems** — بازی‌های retro

### ۵. CLI Tools
- **Bundler** — مدیریت dependencies
- **Rake** — task runner
- **Gem** — package manager

## فلسفهٔ Matz

> "I hope to see Ruby help every programmer in the world to be productive, and to enjoy programming, and to be happy."

Ruby برای **human happiness** طراحی شده:
- نحو (syntax) ساده و خوانا
- convention over configuration
- blocks برای abstraction
- metaprogramming برای flexibility

## نقشهٔ راه دوره (۱۱۰ جلسه)

| فاز | جلسات | موضوع |
|---|---|---|
| ۰ | ۱–۳ | Setup و اولین اسکریپت |
| ۱ | ۴–۲۰ | مبانی: types، strings، numbers، arrays، hashes، methods |
| ۲ | ۲۱–۳۵ | Blocks و Enumerable |
| ۳ | ۳۶–۵۵ | OOP: classes، inheritance، modules، metaprogramming |
| ۴ | ۵۶–۷۵ | Stdlib: IO، File، JSON، Regexp، exceptions |
| ۵ | ۷۶–۹۵ | اکوسیستم: Bundler، RSpec، Sinatra، Rails |
| ۶ | ۹۶–۱۱۰ | پروژه‌های نهایی: CLI، API، gem، games |

## پیش‌نیازها
- آشنایی مقدماتی با هر زبان برنامه‌نویسی
- بدون نیاز به تجربهٔ قبلی با Ruby

## کد این جلسه

`code/main.rb` — دمو سادهٔ Ruby.
