# پاسخ تمرین‌های جلسه ۱۰۲

## آسان

### ۱
```ruby
Gem::Specification.new do |spec|
  spec.name = "mygem"
  spec.version = "1.0.0"
  spec.authors = ["Your Name"]
  spec.summary = "My gem"
  spec.files = Dir["lib/**/*.rb"]
  spec.require_paths = ["lib"]
end
```

### ۲
```ruby
# lib/mygem.rb
require_relative "mygem/version"
require_relative "mygem/core"
require_relative "mygem/utils"
```

## متوسط

### ۳
```ruby
#!/usr/bin/env ruby
require "mygem"
require "optparse"

options = {}
OptionParser.new do |opts|
  opts.on("-n", "--name NAME") { |n| options[:name] = n }
end.parse!

puts MyGem.greet(options[:name] || "World")
```

### ۴
```bash
gem build mygem.gemspec
gem install ./mygem-0.1.0.gem --local
```

## سخت

### ۵
```ruby
spec.add_dependency "json", "~> 2.0"
spec.add_development_dependency "minitest"
```

### ۶
```bash
# Build
rake build

# Push to rubygems.org
gem push mygem-0.1.0.gem
```
