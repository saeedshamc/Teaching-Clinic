# پاسخ تمرین‌های جلسه ۲۴

## آسان
```ruby
def make_counter
  count = 0
  -> { count += 1 }
end
counter = make_counter
counter.call  # => 1
```

### ۲. Factory
```ruby
def make_multiplier(factor)
  ->(x) { x * factor }
end
double = make_multiplier(2)
```

## متوسط
```ruby
def memoize(&block)
  cache = {}
  ->(key) { cache[key] ||= block.call(key) }
end
```

### ۴. Loop capture
```ruby
3.times do |i|
  value = i  # local copy
  funcs << -> { value }
end
```

## سخت
```ruby
def create_processor
  count = 0
  total = 0
  ->(value) do
    count += 1
    total += value
    { count: count, total: total }
  end
end
```

### ۶. Iterator factory
```ruby
def range_iterator(start, finish)
  current = start
  -> do
    if current <= finish
      result = current
      current += 1
      result
    end
  end
end
```
