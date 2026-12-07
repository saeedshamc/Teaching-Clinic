# جلسه ۳۳ — Lazy Enumerators

## اهداف یادگیری
- Lazy evaluation چیست
- `Enumerator::Lazy` برای infinite sequences
- متدهای lazy: map, select, take, drop
- تفاوت eager vs lazy
- Practical use cases برای infinite sequences

## Eager vs Lazy

```ruby
# eager — محاسبه فوری
[1, 2, 3, 4, 5].map { |x| x * 2 }
# => [2, 4, 6, 8, 10]

# lazy — محاسبه به‌تدریج
(1..Float::INFINITY).lazy.map { |x| x * 2 }.take(5).to_a
# => [2, 4, 6, 8, 10]

# بدون lazy، این خط اجرا نمی‌شود
(1..Float::INFINITY).map { |x| x * 2 }.take(5)  # هرگز تمام نمی‌شود!

# lazy sequences
(1..Float::INFINITY).lazy.map { |x| x * 2 }.take(5).to_a
```

## Lazy Enumerators

```ruby
# basic lazy
(1..Float::INFINITY).lazy
# => #<Enumerator::Lazy: ...>

# lazy map
(1..Float::INFINITY).lazy.map { |x| x * 2 }.take(5).to_a
# => [2, 4, 6, 8, 10]

# lazy select
(1..Float::INFINITY).lazy.select(&:even?).take(5).to_a
# => [2, 4, 6, 8, 10]

# lazy reject
(1..Float::INFINITY).lazy.reject(&:even?).take(5).to_a
# => [1, 3, 5, 7, 9]

# lazy take
(1..Float::INFINITY).lazy.take(5).to_a
# => [1, 2, 3, 4, 5]

# lazy drop
(1..Float::INFINITY).lazy.drop(10).take(5).to_a
# => [11, 12, 13, 14, 15]
```

## Lazy Operations

```ruby
# chain lazy operations
(1..Float::INFINITY).lazy
  .select(&:even?)
  .map { |x| x * x }
  .select { |x| x > 100 }
  .take(5)
  .to_a
# => [144, 196, 256, 324, 400]

# lazy with reject
(1..Float::INFINITY).lazy
  .reject { |x| x % 3 == 0 }
  .select(&:even?)
  .take(5)
  .to_a
# => [2, 4, 8, 10, 14]

# lazy with flat_map
(1..Float::INFINITY).lazy
  .flat_map { |x| [x, x * 2] }
  .take(10)
  .to_a
# => [1, 2, 2, 4, 3, 6, 4, 8, 5, 10]

# lazy with each
(1..Float::INFINITY).lazy
  .map { |x| x * 2 }
  .each_with_index
  .take(5)
  .to_a
# => [[2, 0], [4, 1], [6, 2], [8, 3], [10, 4]]
```

## Lazy with Files

```ruby
# lazy file reading
File.foreach("large_file.txt").lazy
  .map { |line| line.strip }
  .select { |line| line.include?("error") }
  .take(10)
  .each { |line| puts line }

# lazy CSV processing
require 'csv'
CSV.foreach("large.csv", headers: true).lazy
  .select { |row| row["amount"].to_i > 1000 }
  .map { |row| row["name"] }
  .take(5)
  .each { |name| puts name }
```

## Lazy Performance

```ruby
# eager — محاسبه همه
arr = (1..1_000_000).to_a.map { |x| x * 2 }

# lazy — محاسبه فقط آنچه نیاز است
result = (1..1_000_000).lazy.map { |x| x * 2 }.take(5).to_a

# benchmark
require 'benchmark'

Benchmark.measure do
  (1..1_000_000).to_a.map { |x| x * 2 }.take(5)
end

Benchmark.measure do
  (1..1_000_000).lazy.map { |x| x * 2 }.take(5).to_a
end

# lazy much faster for large sequences
```

## Practical Use Cases

### Infinite Fibonacci

```ruby
# Fibonacci با lazy
fibonacci = Enumerator.new do |yielder|
  a, b = 0, 1
  loop do
    yielder << a
    a, b = b, a + b
  end
end

fibonacci.lazy.take(20).to_a
# => [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ...]
```

### Prime Numbers

```ruby
# اعداد اول با lazy
def primes
  Enumerator.new do |yielder|
    n = 2
    loop do
      if prime?(n)
        yielder << n
      end
      n += 1
    end
  end
end

def prime?(n)
  return false if n < 2
  (2..Math.sqrt(n)).none? { |i| n % i == 0 }
end

primes.lazy.take(10).to_a
# => [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
```

### Stream Processing

```ruby
# processing stream of data
def process_stream(data)
  data.lazy
    .map { |x| transform(x) }
    .select { |x| valid?(x) }
    .take_while { |x| !stop?(x) }
    .each { |x| output(x) }
end
```

## کد این جلسه

`code/main.rb` — دمو lazy enumerators.
