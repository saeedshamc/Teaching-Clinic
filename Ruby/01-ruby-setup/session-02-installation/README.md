# جلسه ۲ — نصب Ruby

## اهداف یادگیری
- نصب Ruby روی Windows، Linux، macOS
- استفاده از version managers
- Bundler و gems
- irb و environment

## نصب روی Windows

### روش ۱: RubyInstaller (توصیه‌شده)

```powershell
winget install RubyInstallerTeam.Ruby.3.4
```

یا از [rubyinstaller.org](https://rubyinstaller.org/) دانلود کنید.

مسیر نصب پیش‌فرض: `C:\Ruby34-x64\`

### روش ۲: Chocolatey
```powershell
choco install ruby
```

### روش ۳: WSL (توصیه‌شده برای development)
```bash
sudo apt install ruby-full
```

## نصب روی Linux

### Ubuntu/Debian
```bash
sudo apt update
sudo apt install ruby-full
```

### Fedora/RHEL
```bash
sudo dnf install ruby
```

### Arch
```bash
sudo pacman -S ruby
```

## نصب روی macOS

### Homebrew (توصیه‌شده)
```bash
brew install ruby
```

### rbenv + ruby-build
```bash
brew install rbenv ruby-build
eval "$(rbenv init -)"
rbenv install 3.4.0
rbenv global 3.4.0
```

## Version Managers

### rbenv (Unix)
```bash
# نصب نسخه‌ها
rbenv install 3.3.0
rbenv install 3.4.0

# انتخاب نسخه
rbenv local 3.4.0    # per-project
rbenv global 3.4.0   # system-wide

# مشاهده نسخه‌ها
rbenv versions
```

### RVM
```bash
# نصب RVM
\curl -sSL https://get.rvm.io | bash

# نصب Ruby
rvm install 3.4.0
rvm use 3.4.0
```

### chruby + ruby-install
```bash
# نصب ruby-install
brew install ruby-install chruby

# نصب Ruby
ruby-install ruby 3.4.0
```

## Bundler — مدیریت Dependencies

```bash
# نصب bundler
gem install bundler

# ساخت پروژه
gem init Gemfile
bundle install

# اجرای با bundle
bundle exec ruby script.rb
```

## irb — Interactive Ruby

```bash
irb
# یا با فایل
irb script.rb
```

مثال:
```ruby
irb(main):001:0> 1 + 1
=> 2
irb(main):002:0> "hello".upcase
=> "HELLO"
irb(main):003:0> [1,2,3].map { |x| x * 2 }
=> [2, 4, 6]
```

## Gems — پکیج‌های Ruby

```bash
# جستجوی gem
gem search rails

# نصب gem
gem install rails

# لیست gems نصب‌شده
gem list

# حذف gem
gem uninstall rails
```

## فهرست Gems معروف

| Gem | کاربرد |
|---|---|
| **rails** | Web framework |
| **sinatra** | Micro web framework |
| **rspec** | Testing |
| **bundler** | Dependency management |
| **nokogiri** | HTML/XML parsing |
| **json** | JSON |
| **httparty** | HTTP client |
| **sidekiq** | Background jobs |
| **devise** | Authentication |
| **pundit** | Authorization |

## Troubleshooting

### خطای رایج: `gem` permission denied
```bash
# راه‌حل: نصب در user directory
export GEM_HOME=$HOME/.gem
export PATH=$GEM_HOME/bin:$PATH
```

### خطای SSL certificate
```bash
# روی Windows
set SSL_CERT_FILE=C:\Ruby34-x64\ssl\cert.pem
```

## کد این جلسه

`code/main.rb` — تست environment.
