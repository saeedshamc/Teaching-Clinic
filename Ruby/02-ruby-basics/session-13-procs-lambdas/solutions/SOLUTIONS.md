# پاسخ تمرین‌های جلسه ۱۳

## آسان
```ruby
proc_obj = proc { |x, y| x + y }
lambda_obj = ->(x, y) { x + y }

proc_obj.call(1, 2)      # => 3
lambda_obj.call(1, 2)    # => 3
# lambda_obj.call(1)     # ArgumentError
```

### ۲. Closure
```ruby
def counter
  count = 0
  -> { count += 1 }
end
c = counter
c.call  # => 1
c.call  # => 2
```

## متوسط
```ruby
def on(event, &callback)
  @callbacks[event] << callback
end
```

### ۴. Memoization
```ruby
def memoize(&block)
  cache = {}
  ->(key) { cache[key] ||= block.call(key) }
end
```

## سخت
```ruby
method_proc = user.method(:adult?)
method_proc.call
```

### ۶. Partial application
```ruby
add_five = ->(b) { add(5, b) }
add_five.call(3)  # => 8
```
