# پاسخ تمرین‌های جلسه ۱۷

## آسان
```ruby
pattern = /hello/i
"Hello".match?(pattern)  # => true
```

### ۲. Scan/Gsub
```ruby
"hello world".scan(/\w+/)  # => ["hello", "world"]
"hello".gsub(/l/, "L")     # => "heLLo"
```

## متوسط
```ruby
match = "John Doe".match(/(?<first>\w+)\s+(?<last>\w+)/)
match[:first]  # => "John"
match[:last]   # => "Doe"
```

### ۴. Lookahead
```ruby
"hello world".match?(/hello(?=\s)/)  # => true
"hello world".match?(/hello(?!\s)/) # => false
```

## سخت
```ruby
email_pattern = /\A[\w+\-.]+@[a-z\d\-]+(\.[a-z\d\-]+)*\.[a-z]+\z/i
```

### ۶. Log parser
```ruby
log = "2024-01-15 10:30:45 ERROR Something failed"
match = log.match(/(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) (\w+) (.*)/)
```
