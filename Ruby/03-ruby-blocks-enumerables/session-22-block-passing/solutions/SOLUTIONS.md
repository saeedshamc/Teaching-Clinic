# پاسخ تمرین‌های جلسه ۲۲

## آسان
```ruby
def outer(&block)
  inner(&block)
end
def inner
  yield "Hello"
end
outer { |msg| puts msg }
```

### ۲. &block forwarding
```ruby
def logged(&block)
  puts "Before"
  result = method(&block)
  puts "After"
  result
end
```

## متوسط
```ruby
def check_arity(&block)
  puts block.arity
end
check_arity { |x, y| x + y }  # => 2
```

### ۴. Callback
```ruby
emitter.on(:event) { |data| process(data) }
emitter.emit(:event, data)
```

## سخت
```ruby
def decorator(&block)
  before
  result = yield
  after
  result
end
```

### ۶. Transaction
```ruby
def transaction(&block)
  begin
    yield
    puts "Committed"
  rescue
    puts "Rolled back"
  end
end
```
