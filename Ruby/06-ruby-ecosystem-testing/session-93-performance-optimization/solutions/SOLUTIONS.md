# پاسخ تمرین‌های جلسه ۹۳

## آسان

### ۱
```ruby
require 'benchmark'

data = (1..100_000).to_a

Benchmark.bm(10) do |x|
  x.report("each") { data.each { |n| n * 2 } }
  x.report("map") { data.map { |n| n * 2 } }
end
```

### ۲
```ruby
class Factorial
  def initialize
    @cache = { 0 => 1, 1 => 1 }
  end

  def fact(n)
    @cache[n] ||= n * fact(n - 1)
  end
end
```

## متوسط

### ۳
```ruby
require 'benchmark/ips'

Benchmark.ips do |x|
  x.report("+ operator") { "hello" + " world" }
  x.report("<< operator") { s = "hello"; s << " world" }
  x.report("concat") { "hello".concat(" world") }
  x.report("format") { format("%s %s", "hello", "world") }
  x.compare!
end
```

### ۴
```ruby
# کند
result = data.select { |x| x.even? }.map { |x| x * 2 }

# سریع — یک pass
result = data.each_with_object([]) do |x, acc|
  acc << x * 2 if x.even?
end
```

## سخت

### ۵
```ruby
class LRUCache
  def initialize(max_size)
    @max_size = max_size
    @cache = {}
    @order = []
  end

  def get(key)
    return nil unless @cache.key?(key)
    @order.delete(key)
    @order << key
    @cache[key]
  end

  def set(key, value)
    if @cache.key?(key)
      @order.delete(key)
    elsif @order.size >= @max_size
      oldest = @order.shift
      @cache.delete(oldest)
    end
    @cache[key] = value
    @order << key
  end
end
```

### ۶
```ruby
require 'benchmark'

data = Array.new(100_000) { rand(1..1000) }

Benchmark.bm(15) do |x|
  x.report("sort") { data.sort }
  x.report("sort_by") { data.sort_by { |n| -n } }
  x.report("min_by") { data.min_by { |n| n } }
  x.report("max_by") { data.max_by { |n| n } }
end
```
