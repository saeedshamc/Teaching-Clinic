# پاسخ تمرین‌های جلسه ۱۵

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
(1..Float::INFINITY).lazy.map { |x| x * 2 }.first(5)
```

### ۴. each_with_object
```ruby
enum.each_with_object([]) do |x, acc|
  acc << x * 2 if x.even?
end
```

## سخت
```ruby
class Deck
  include Enumerable
  def each
    @cards.each { |card| yield card }
  end
end
```

### ۶. Benchmark
```ruby
require 'benchmark'
puts Benchmark.measure { (1..10000).map { |x| x * 2 }.select(&:even?) }
puts Benchmark.measure { (1..10000).lazy.map { |x| x * 2 }.select(&:even?).force }
```
