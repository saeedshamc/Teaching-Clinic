# پاسخ تمرین‌های جلسه ۸

## آسان
```ruby
hash = { name: "Alice", age: 30 }
puts hash[:name]
```

### ۲. Fetch
```ruby
hash = { name: "Alice" }
hash.fetch(:age, 0)      # => 0
hash.fetch(:x) { "N/A" } # => "N/A"
```

## متوسط
```ruby
user = {
  name: "Alice",
  address: { city: "Tehran", zip: "123" }
}
user[:address][:city]  # => "Tehran"
user.dig(:address, :city)
```

### ۴. Sort
```ruby
hash = { b: 2, a: 1 }
hash.sort           # => [[:a, 1], [:b, 2]]
hash.sort.to_h      # => {a: 1, b: 2}
hash.sort_by { |k, v| v }
```

## سخت
```ruby
# compare_by_identity
key1 = "name"
key2 = "name".dup
hash = {}.compare_by_identity
hash[key1] = 1
hash[key2] = 2
hash.size  # => 2
```

### ۶. Default block
```ruby
counter = Hash.new { |h, k| h[k] = 0 }
counter[:x] += 1
```
