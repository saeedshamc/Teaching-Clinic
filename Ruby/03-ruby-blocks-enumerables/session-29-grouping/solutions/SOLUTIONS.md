# پاسخ تمرین‌های جلسه ۲۹

## آسان
```ruby
[1, 2, 3, 4, 5].group_by(&:even?)
# => {false=>[1, 3, 5], true=>[2, 4]}
```

### ۲. Partition
```ruby
evens, odds = [1, 2, 3, 4, 5].partition(&:even?)
# evens => [2, 4], odds => [1, 3, 5]
```

## متوسط
```ruby
data.chunk_while { |a, b| b - a == 1 }.to_a
```

### ۴. Tally
```ruby
words.tally
words.tally(&:length)
```

## سخت
```ruby
words.slice_when { |a, b| a.length != b.length }.to_a
```

### ۶. Grouping patterns
```ruby
users.group_by { |u| u[:dept] }
     .transform_values { |group| group.map { |u| u[:name] } }
```
