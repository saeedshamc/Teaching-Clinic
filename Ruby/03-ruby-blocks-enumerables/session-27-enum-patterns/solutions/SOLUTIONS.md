# پاسخ تمرین‌های جلسه ۲۷

## آسان
```ruby
["hello", "world"].map(&:upcase)  # => ["HELLO", "WORLD"]
[1, 2, 3].select(&:even?)         # => [2]
[1, 2, 3].reject(&:even?)         # => [1, 3]
```

### ۲. Select vs Reject
```ruby
# select — keep true
evens = arr.select(&:even?)
# reject — remove true
odds = arr.reject(&:even?)
```

## متوسط
```ruby
[1, 2, 3, 4, 5].filter_map { |x| x * 2 if x.even? }
# => [4, 8]
```

### ۴. Reduce for aggregation
```ruby
sales.reduce(Hash.new(0)) do |hash, sale|
  hash[sale[:product]] += sale[:amount]
  hash
end
```

## سخت
```ruby
users.group_by { |u| u[:dept] }
     .transform_values { |group| group.map { |u| u[:name] } }
```

### ۶. each_with_object
```ruby
array.each_with_object([]) do |x, acc|
  acc << transform(x) if condition?(x)
end
```
