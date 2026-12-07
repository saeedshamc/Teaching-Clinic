# پاسخ تمرین‌های جلسه ۲۰

## آسان
```ruby
# Types
puts 42.class      # Integer
puts 3.14.class    # Float
puts "hello".class # String
puts :hello.class  # Symbol
puts [1,2,3].class # Array
puts({}.class)     # Hash
puts (1..5).class  # Range
```

### ۲. String methods
```ruby
"hello".upcase
"hello".strip
"a,b,c".split(",")
"hello".gsub("l", "L")
```

## متوسط
```ruby
# Array + Hash
users = [{name: "Alice", age: 30}, {name: "Bob", age: 25}]
users.select { |u| u[:age] > 28 }
users.map { |u| u[:name] }
```

### ۴. Custom enumerable
```ruby
class MyRange
  include Enumerable
  def each
    yield 1
    yield 2
  end
end
MyRange.new.map { |x| x * 2 }
```

## سخت
```ruby
# Capstone project — see project/solution/main.rb
```

### ۶. Best practices
```ruby
# See README.md for comprehensive review
```
