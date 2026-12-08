# جلسه ۹۴ — Capstone: ساخت CLI Tool با Gems

## اهداف یادگیری
- `optparse` برای پارس کردن آرگومان‌ها
- ساختار پروژهٔ gem
- `Gemfile` و dependencies
- رنگ و خروجی terminal (`colorize` یا ANSI)
- ساختار commands/subcommands
- error handling و exit codes
- packaging با `gem build`

## ساختار پروژه

```
mycli/
├── Gemfile
├── mycli.gemspec
├── bin/
│   └── mycli
└── lib/
    └── mycli/
        ├── cli.rb
        ├── commands/
        │   ├── init.rb
        │   └── run.rb
        └── version.rb
```

## optparse مثال

```ruby
require 'optparse'

options = {}
OptionParser.new do |opts|
  opts.banner = "Usage: mycli [options]"
  opts.on("-v", "--verbose", "Verbose output") { options[:verbose] = true }
  opts.on("-o", "--output FILE", "Output file") { |f| options[:output] = f }
  opts.on("-h", "--help", "Show help") { puts opts; exit }
end.parse!
```

## Subcommands

```ruby
case ARGV.shift
when "init" then InitCommand.run
when "run" then RunCommand.run
else puts "Unknown command"
end
```

## ANSI colors (بدون gem)

```ruby
module Colors
  RED = "\e[31m"
  GREEN = "\e[32m"
  YELLOW = "\e[33m"
  RESET = "\e[0m"

  def self.red(text) = "#{RED}#{text}#{RESET}"
end
```

## پروژه جلسه

`project/PROJECT.md` را بخوانید — یک `filesort` CLI می‌سازید که فایل‌ها را بر اساس پسوند مرتب کند.
