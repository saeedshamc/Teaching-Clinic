# پاسخ تمرین‌های جلسه ۷۶

## آسان
```ruby
# Gemfile
source "https://rubygems.org"

gem "json", "~> 2.0"
gem "csv", "~> 3.0"
gem "date", "~> 3.0"
```

### ۲. bundle install
```bash
bundle install
# Gemfile.lock ساخته می‌شود با نسخه‌های دقیق
```

## متوسط
```ruby
group :development do
  gem "pry"
  gem "rubocop"
end

group :test do
  gem "rspec"
  gem "minitest"
end
```

### ۴. GitHub source
```ruby
gem "sinatra", github: "sinatra/sinatra"
# یا
gem "my_gem", git: "https://github.com/user/my_gem.git", branch: "main"
```

### ۵. bundle exec
```bash
bundle exec ruby main.rb
bundle exec rspec
```

## سخت
```ruby
# Gemfile با environment-specific
group :development do
  gem "pry", require: false
  gem "better_errors"
end

group :test do
  gem "rspec", "~> 3.12"
  gem "simplecov"
end

group :production do
  gem "puma", "~> 6.0"
end
```

### ۷. Private source
```ruby
source "https://gems.example.com" do
  gem "internal-gem"
end
# یا با authentication
gem "private_gem", source: "https://user:token@gems.example.com"
```

### ۸. Dependency conflict
```bash
# بررسی conflict
bundle install
# اگر conflict بود:
bundle update specific_gem
# یا pin کردن نسخه‌ها
```
