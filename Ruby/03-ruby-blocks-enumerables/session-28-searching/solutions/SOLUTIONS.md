# پاسخ تمرین‌های جلسه ۲۸

## آسان
```ruby
[1, 2, 3, 4, 5].find { |x| x > 3 }  # => 4
[1, 2, 3, 4, 5].any? { |x| x > 3 }  # => true
[1, 2, 3, 4, 5].all? { |x| x > 0 }  # => true
```

### ۲. any?/all?
```ruby
arr.any?(&:even?)   # => true
arr.all?(&:positive?) # => true
```

## متوسط
```ruby
[1, 2, 3, 4, 5].find_index { |x| x > 3 }  # => 3
[1, 2, 3, 4, 5].count(&:even?)           # => 2
```

### ۴. count
```ruby
arr.count           # => 5
arr.count { |x| x.even? }  # => 2
arr.count(2)        # => count of 2s
```

## سخت
```ruby
users.find { |u| u[:role] == "admin" && u[:age] > 30 }
```

### ۶. Benchmark
```ruby
require 'benchmark'
puts Benchmark.measure { large_array.find { |x| x > 50_000 } }
```
