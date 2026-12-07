# پاسخ تمرین‌های جلسه ۳۱

## آسان
```ruby
names = ["Alice", "Bob"]
ages = [30, 25]
users = names.zip(ages).map { |name, age| {name: name, age: age} }
```

### ۲. Flatten with depth
```ruby
[1, [2, 3], [4, [5, 6]]].flatten(1)  # => [1, 2, 3, 4, [5, 6]]
```

## متوسط
```ruby
data.compact.uniq  # => removes nils and duplicates
```

### ۴. Tally
```ruby
words.tally
words.map(&:length).tally
```

## سخت
```ruby
users.uniq { |u| u[:id] }
```

### ۶. Iterative flatten
```ruby
def iterative_flatten(array, depth = nil)
  result = []
  array.each do |item|
    if item.is_a?(Array) && (depth.nil? || depth > 0)
      result.concat(iterative_flatten(item, depth ? depth - 1 : nil))
    else
      result << item
    end
  end
  result
end
```
