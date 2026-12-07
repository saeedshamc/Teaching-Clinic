# پاسخ تمرین‌های جلسه ۷

## آسان
```ruby
arr = [1, 2, 3, 4, 5]
squared = arr.map { |x| x * x }
# => [1, 4, 9, 16, 25]
```

### ۲. Select/Reject
```ruby
evens = arr.select { |x| x.even? }
odds = arr.reject { |x| x.even? }
```

## متوسط
```ruby
arr.sort
arr.sort.reverse
nested.flatten
```

### ۴. Flatten
```ruby
nested = [1, [2, 3], [4, [5, 6]]]
nested.flatten    # => [1, 2, 3, 4, 5, 6]
nested.flatten(1) # => [1, 2, 3, 4, [5, 6]]
```

## سخت
```ruby
# each_with_object
result = arr.each_with_object([]) do |x, acc|
  doubled = x * 2
  acc << doubled if doubled > 4
end
```

### ۶. Benchmark
```ruby
require 'benchmark'
arr = (1..10000).to_a
puts Benchmark.measure { arr.map { |x| x * 2 }.select { |x| x > 4 } }
puts Benchmark.measure { arr.lazy.map { |x| x * 2 }.select { |x| x > 4 }.force }
```
