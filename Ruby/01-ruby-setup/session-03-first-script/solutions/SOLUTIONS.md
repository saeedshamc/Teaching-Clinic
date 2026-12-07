# پاسخ تمرین‌های جلسه ۳

## آسان
```ruby
# irb
puts "Hello"  # => Hello
```

```bash
# file.rb
puts "Hello"
```

```bash
ruby file.rb
```

## متوسط
```ruby
p [1, 2, 3]        # => [1, 2, 3]
pp({a: 1, b: [2,3]}) # => {:a=>1, :b=>[2, 3]}
```

### ۴. Loop
```ruby
3.times { |i| puts "Iteration #{i}" }
# یا
[1,2,3].each { |n| puts n }
```

## سخت
```ruby
#!/usr/bin/env ruby
# script.rb
puts "Executable script"
```

```bash
chmod +x script.rb
./script.rb
```

### ۶. Documented script
```ruby
#!/usr/bin/env ruby
# frozen_string_literal: true
# This script demonstrates Ruby basics
# Author: Saeed
# Date: 2024-01-01

=begin
Usage: ruby script.rb [name]
Description: Greets the user
=end

name = ARGV[0] || "World"
puts "Hello, #{name}!"
```
