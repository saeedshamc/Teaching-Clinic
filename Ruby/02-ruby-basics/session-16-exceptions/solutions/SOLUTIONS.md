# پاسخ تمرین‌های جلسه ۱۶

## آسان
```ruby
begin
  1 / 0
rescue ZeroDivisionError => e
  puts e.message
end
```

### ۲. begin/ensure
```ruby
file = File.open("test.txt")
begin
  # process
ensure
  file.close
end
```

## متوسط
```ruby
class MyError < StandardError
  def initialize(msg)
    super
  end
end
raise MyError, "Custom error"
```

### ۴. Multiple rescue
```ruby
rescue ArgumentError => e
  # handle
rescue TypeError => e
  # handle
rescue => e
  # handle
end
```

## سخت
```ruby
attempts = 0
begin
  attempts += 1
  raise "Fail" if attempts < 3
rescue
  retry if attempts < 3
end
```

### ۶. Hierarchy
```ruby
# StandardError is the base for most errors
# rescue => e catches StandardError
```
