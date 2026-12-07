# پاسخ تمرین‌های جلسه ۹

## آسان
```ruby
(1..5).to_a    # => [1, 2, 3, 4, 5]
(1...5).to_a   # => [1, 2, 3, 4]
```

### ۲. Step
```ruby
(1..10).step(2) { |x| puts x }  # 1, 3, 5, 7, 9
```

## متوسط
```ruby
case score
when 90..100 then "A"
when 80...90 then "B"
else "F"
end
```

### ۴. Endless
```ruby
(5..).first(5)  # => [5, 6, 7, 8, 9]
```

## سخت
```ruby
(0.0..1.0).step(0.1).to_a
```

### ۶. Lazy
```ruby
(1..Float::INFINITY).lazy.map { |x| x * 2 }.first(10)
```
