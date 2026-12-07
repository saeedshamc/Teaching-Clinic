# پاسخ تمرین‌های جلسه ۲۶

## آسان
```ruby
class MyRange
  include Enumerable
  def each
    yield 1
    yield 2
  end
end
MyRange.new.map { |x| x * 2 }
```

### ۲. Core methods
```ruby
enum.map { |x| x * 2 }
enum.select(&:even?)
enum.inject(:+)
```

## متوسط
```ruby
class EvenNumbers
  include Enumerable
  def each
    (1..20).each { |i| yield i if i.even? }
  end
end
```

### ۴. Lazy enumerator
```ruby
(1..Float::INFINITY).lazy.map { |x| x * 2 }.first(5)
```

## سخت
```ruby
class Fibonacci
  include Enumerable
  def each
    a, b = 0, 1
    @limit.times do
      yield a
      a, b = b, a + b
    end
  end
end
```

### ۶. Benchmark
```ruby
require 'benchmark'
puts Benchmark.measure { (1..10000).map { |x| x * 2 }.select(&:even?) }
puts Benchmark.measure { (1..10000).lazy.map { |x| x * 2 }.select(&:even?).force }
```
