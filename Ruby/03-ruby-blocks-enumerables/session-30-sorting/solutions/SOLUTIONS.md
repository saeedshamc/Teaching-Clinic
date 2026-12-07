# پاسخ تمرین‌های جلسه ۳۰

## آسان
```ruby
["banana", "apple", "cherry"].sort_by(&:length)
# => ["apple", "banana", "cherry"]
```

### ۲. min_by/max_by
```ruby
users.min_by { |u| u[:age] }
users.max_by { |u| u[:salary] }
```

## متوسط
```ruby
users.sort_by { |u| [u[:dept], -u[:salary]] }
```

### ۴. minmax_by
```ruby
youngest, oldest = users.minmax_by { |u| u[:age] }
```

## سخت
```ruby
class UserComparator
  include Comparable
  def <=>(other)
    age <=> other.age
  end
end
```

### ۶. Benchmark
```ruby
puts Benchmark.measure { large_array.sort_by(&:abs) }
puts Benchmark.measure { large_array.sort { |a, b| a.abs <=> b.abs } }
```
