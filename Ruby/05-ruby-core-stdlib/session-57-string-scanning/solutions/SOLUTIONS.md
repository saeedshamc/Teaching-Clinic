# پاسخ تمرین‌های جلسه ۵۷

## آسان
```ruby
text.sub("World", "Ruby")
text.gsub("hello", "hi")
```

### ۲. scan
```ruby
text.scan(/(\w+):/) { |m| m[0] }
```

## متوسط
```ruby
"a,b,c,d,e".split(",", 3)  # => ["a", "b", "c,d,e"]
"Hello World Ruby".partition("World")
```

### ۵. Mutation
```ruby
text = "Hello"
text.upcase!  # mutates
result = text.upcase  # returns new
```

## سخت
```ruby
log_line = "2024-01-15 10:30:45 ERROR [auth] Login failed"
timestamp = log_line[/\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/]
level = log_line[/\b(ERROR|WARN|INFO|DEBUG)\b/]
```

### ۷. CSV parser
```ruby
fields = line.split(",")
name = "#{fields[0]} #{fields[1]}"
```
