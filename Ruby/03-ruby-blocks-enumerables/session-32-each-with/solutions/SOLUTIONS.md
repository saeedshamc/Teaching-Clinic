# پاسخ تمرین‌های جلسه ۳۲

## آسان
```ruby
["a", "b", "c"].each_with_index do |item, i|
  puts "#{i}: #{item}"
end
```

### ۲. each_with_object
```ruby
[1, 2, 3, 4, 5].each_with_object([]) do |x, acc|
  acc << x if x.even?
end
```

## متوسط
```ruby
users.each_with_object({}) do |user, hash|
  hash[user[:name]] = user[:age]
end
```

### ۴. each_with_index with map
```ruby
["a", "b", "c"].each_with_index.map do |item, i|
  "#{i}: #{item}"
end
```

## سخت
```ruby
[1, 2, 3, 4, 5].each_with_object({sum: 0, count: 0}) do |x, acc|
  acc[:sum] += x
  acc[:count] += 1
end
```

### ۶. Benchmark
```ruby
require 'benchmark'
puts Benchmark.measure { large_array.map { |x| x * 2 }.select(&:even?) }
puts Benchmark.measure { large_array.each_with_object([]) { |x, acc| acc << x * 2 if x.even? } }
```
