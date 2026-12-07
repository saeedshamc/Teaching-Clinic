# جلسه ۷۶ — Bundler و Gemfile

## اهداف یادگیری
- Gemfile چیست و چرا لازم است
- Gemfile و Gemfile.lock
- `bundle install` / `bundle exec` / `bundle update`
- Groupها و environment-specific gems
- Gemsources و private gems
- Dependency resolution

## Bundler چیست؟

Bundler یک dependency manager برای Ruby است که:
- همهٔ gemهای پروژه را در یک `Gemfile` تعریف می‌کند
- نسخه‌های دقیق را در `Gemfile.lock` قفل می‌کند
- با `bundle exec` محیط ایزوله اجرا می‌کند

## Gemfile

```ruby
source "https://rubygems.org"

gem "minitest", "~> 5.0"
gem "rake", "~> 13.0"

group :development, :test do
  gem "rspec", "~> 3.12"
end

group :production do
  gem "puma", "~> 6.0"
end
```

## دستورات کلیدی

```bash
bundle init              # ساخت Gemfile خالی
bundle install           # نصب gems (bundle i)
bundle exec ruby main.rb # اجرای با gems پروژه
bundle exec rspec        # اجرای rspec پروژه
bundle update            # به‌روزرسانی gems
bundle list              # لیست gems نصب‌شده
bundle show GEM_NAME     # مسیر نصب یک gem
bundle open GEM_NAME     # باز کردن سورس gem
```

## Gemfile vs gem install

| روش | توضیح |
|---|---|
| `gem install sinatra` | نصب سراسری — بدون version control |
| `bundle install` | نصب محلی پروژه — قابل تکرار برای تیم |

## Groupها

```ruby
group :development do
  gem "pry"        # فقط توسعه
end

group :test do
  gem "rspec"      # فقط تست
end

group :production do
  gem "puma"       # فقط production
end
```

نصب گروه خاص:
```bash
bundle install --without production
bundle config set without "production"
```

## Sources

```ruby
source "https://rubygems.org"                    # پیش‌فرض
source "https://gems.example.com" do             # private source
  gem "internal-gem"
end

gem "sinatra", github: "sinatra/sinatra"         # از GitHub
gem "my_gem", git: "https://github.com/me/my_gem.git", branch: "main"
gem "local_gem", path: "../local_gem"            # مسیر محلی
```

## Gemfile.lock

بعد از `bundle install`، فایل `Gemfile.lock` ساخته می‌شود:
- نسخهٔ دقیق هر gem
- dependency tree کامل
- checksumها
- **هرگز** در gitignore نگذارید — باید commit شود

## Demo

`code/main.rb` را اجرا کنید تا Gemfile ساخته و تست شود.

## پروژهٔ عملی

`project/PROJECT.md`
