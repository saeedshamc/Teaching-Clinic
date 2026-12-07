# پاسخ تمرین‌های جلسه ۶

## آسان
```ruby
sym = :hello
str = "hello"
puts sym == str  # false
puts sym.to_s    # "hello"
puts str.to_sym  # :hello
```

### ۲. %i
```ruby
symbols = %i[hello world ruby]
# => [:hello, :world, :ruby]
```

## متوسط
```ruby
# Hash with symbols
user = { name: "Alice", age: 30 }
puts user[:name]
```

### ۴. Keyword arguments
```ruby
def greet(name:, age: 0)
  puts "#{name}, #{age}"
end
greet(name: "Alice", age: 30)
```

## سخت
```ruby
# method_missing
def method_missing(name, *args)
  if name.to_s.start_with?("get_")
    puts "Getting #{name}"
  else
    super
  end
end
```

### ۶. Benchmark
```ruby
require 'benchmark'
sym = :hello
str = "hello"
puts Benchmark.measure { 1_000_000.times { sym == :hello } }
puts Benchmark.measure { 1_000_000.times { str == "hello" } }
```
