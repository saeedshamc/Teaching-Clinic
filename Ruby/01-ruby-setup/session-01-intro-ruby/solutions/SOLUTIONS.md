# پاسخ تمرین‌های جلسه ۱

## آسان
```bash
ruby -v
# ruby 3.4.13 (2026-11-19 revision 48857d6f2e) +PRISM [x64-mingw-ucrt]
```

```ruby
# hello.rb
puts "Hello"
```

## متوسط
```ruby
puts 42.class      # Integer
puts "hi".class    # String
puts nil.class     # NilClass
puts :sym.class    # Symbol
puts [].class      # Array
puts({}.class)     # Hash
```

### ۴. Filter
```ruby
numbers = [1,2,3,4,5,6,7,8,9,10]
evens = numbers.select { |n| n.even? }
puts evens.inspect  # => [2, 4, 6, 8, 10]
```

## سخت
```ruby
puts (1..20).map { |i| 
  i % 15 == 0 ? "FizzBuzz" : i % 3 == 0 ? "Fizz" : i % 5 == 0 ? "Buzz" : i 
}.join(", ")
```

### ۶. Hash با symbols
```ruby
person = {name: "Ali", age: 30, city: "Tehran"}
person.each do |key, value|
  puts "#{key}: #{value}"
end
```
