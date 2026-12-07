# پاسخ تمرین‌های جلسه ۵

## آسان
```ruby
name = "Alice"
age = 30
puts "Name: #{name}, Age: #{age}"
```

### ۲. Case methods
```ruby
puts "hello".upcase    # => HELLO
puts "WORLD".downcase  # => world
puts "  hi  ".strip    # => hi
```

## متوسط
```ruby
# gsub with regex
"hello world".gsub(/[aeiou]/, "*")  # => "h*ll* w*rld"
```

### ۴. Heredoc
```ruby
text = <<~TEXT
  Line 1
  Line 2
  Line 3
TEXT
```

## سخت
```ruby
# string builder
result = +""
1000.times { result << "x" }
```

### ۶. Encoding
```ruby
str = "café".force_encoding("UTF-8")
puts str.encoding
puts str.valid_encoding?
```
