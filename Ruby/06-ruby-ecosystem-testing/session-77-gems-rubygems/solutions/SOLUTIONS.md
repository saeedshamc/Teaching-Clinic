# پاسخ تمرین‌های جلسه ۷۷

## آسان
```bash
gem list
# نمونه: json، csv، date، minitest، rake، bundler
```

### ۲. gem contents
```bash
gem contents json
# لیست فایل‌های gem json
```

## متوسط
```ruby
# my_gem.gemspec
Gem::Specification.new do |s|
  s.name = "my_gem"
  s.version = "1.0.0"
  s.summary = "Test gem"
  s.authors = ["Me"]
  s.files = Dir["lib/**/*"]
  s.require_paths = ["lib"]
end
```

### ۴. gem build
```bash
gem build my_gem.gemspec
# خروجی: my_gem-1.0.0.gem
```

### ۵. gem install --local
```bash
gem install --local ./my_gem-1.0.0.gem
```

## سخت
```
my_gem/
├── lib/
│   ├── my_gem.rb
│   └── my_gem/
│       ├── version.rb
│       └── core.rb
├── test/
│   └── test_my_gem.rb
├── my_gem.gemspec
├── Gemfile
└── README.md
```

### ۷. gem push
```bash
# نیاز به API key از rubygems.org
gem push my_gem-1.0.0.gem
```

### ۸. Dependency conflict
```bash
# بررسی dependencies
gem dependency sinatra --reverse-dependencies
# pin کردن نسخه
gem install sinatra -v 2.0.0
```
