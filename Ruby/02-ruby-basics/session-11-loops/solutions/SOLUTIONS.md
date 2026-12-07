# پاسخ تمرین‌های جلسه ۱۱

## آسان
```ruby
5.times { |i| puts i }
1.upto(5) { |i| puts i }
```

### ۲. While/Until
```ruby
count = 0
while count < 5
  puts count
  count += 1
end

until count >= 5
  puts count
  count += 1
end
```

## متوسط
```ruby
(1..10).each do |i|
  break if i > 5
  next if i.even?
  puts i
end
```

### ۴. Inject
```ruby
sum = (1..10).inject(:+)
product = (1..5).inject(:*)
```

## سخت
```ruby
loop do
  puts "Hello"
  break if rand > 0.9
end
```

### ۶. Custom Enumerable
```ruby
class Counter
  include Enumerable
  def each
    yield 1
    yield 2
    yield 3
  end
end
Counter.new.map { |x| x * 2 }  # => [2, 4, 6]
```
