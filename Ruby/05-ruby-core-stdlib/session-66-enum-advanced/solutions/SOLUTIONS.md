# پاسخ تمرین‌های جلسه ۶۶

## آسان
```ruby
users.sort_by { |u| u[:age] }
users.min_by { |u| u[:age] }
users.max_by { |u| u[:salary] }
```

### ۲. group_by/partition
```ruby
users.group_by { |u| u[:department] }
numbers.partition { |n| n.even? }
```

## متوسط
```ruby
words.tally
users.each_with_object({}) { |u, h| h[u[:id]] = u }
```

### ۴. chunk_while
```ruby
numbers.chunk_while { |a, b| b - a == 1 }.to_a
```

### ۵. each_with_*
```ruby
users.each_with_index { |name, i| puts "#{i}: #{name}" }
users.each_with_object({}) { |name, h| h[name] = name.length }
```

### ۶. flat_map/filter_map
```ruby
users.flat_map { |u| u[:tags] }
numbers.filter_map { |n| n * 2 if n.even? }
```

## سخت
```ruby
result = users
  .select { |u| u[:active] }
  .map { |u| { name: u[:name], salary: u[:salary] } }
  .sort_by { |u| -u[:salary] }
  .first(2)
```

### ۸. Frequency
```ruby
words.tally.sort_by { |_, count| -count }
```

### ۹. Aggregation
```ruby
orders.group_by { |o| o[:customer] }.each do |customer, orders|
  total = orders.sum { |o| o[:amount] }
  puts "#{customer}: $#{total}"
end
```
