# پاسخ تمرین‌های جلسه ۳۳

## آسان
```ruby
(1..Float::INFINITY).lazy.map { |x| x * 2 }.take(5).to_a
```

### ۲. Take and drop
```ruby
(1..Float::INFINITY).lazy.take(5).to_a  # => [1, 2, 3, 4, 5]
(1..Float::INFINITY).lazy.drop(10).take(5).to_a  # => [11, 12, 13, 14, 15]
```

## متوسط
```ruby
fibonacci = Enumerator.new do |yielder|
  a, b = 0, 1
  loop do
    yielder << a
    a, b = b, a + b
  end
end
fibonacci.lazy.take(20).to_a
```

### ۴. Primes
```ruby
primes = Enumerator.new do |yielder|
  n = 2
  loop do
    yielder << n if prime?(n)
    n += 1
  end
end
primes.lazy.take(10).to_a
```

## سخت
```ruby
File.foreach("file.txt").lazy
  .map { |line| line.strip }
  .select { |line| line.include?("error") }
  .take(10)
```

### ۶. Stream processing
```ruby
def process_stream(data)
  data.lazy
    .map { |x| transform(x) }
    .select { |x| valid?(x) }
    .take_while { |x| !stop?(x) }
    .each { |x| output(x) }
end
```
