# پاسخ تمرین‌های جلسه ۲

## آسان
```bash
ruby -v
# ruby 3.4.13 (2026-11-19 revision 48857d6f2e) +PRISM [x64-mingw-ucrt]
```

```ruby
# irb
irb(main):001:0> 1+1
=> 2
```

## متوسط
```bash
gem list
# *** LOCAL GEMS ***
# bundler (2.5.0)
# json (2.7.0)
# ...
```

### ۴. نصب gem
```bash
gem install bundler
```

## سخت
```bash
# rbenv install
rbenv install 3.3.0
rbenv install 3.4.0
rbenv local 3.4.0
```

### ۶. Gemfile
```ruby
# Gemfile
source 'https://rubygems.org'
gem 'rails', '~> 7.0'
gem 'rspec', '~> 3.0'
```

```bash
bundle install
```
