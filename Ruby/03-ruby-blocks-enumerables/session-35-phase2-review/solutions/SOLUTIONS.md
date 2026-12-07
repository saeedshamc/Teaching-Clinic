# پاسخ تمرین‌های جلسه ۳۵

## آسان
مرور همهٔ مفاهیم فاز ۲:
- Blocks و yield
- Enumerable methods
- Procs و Lambdas
- Closures
- Lazy enumerators
- Fibers

### ۲. Blocks
```ruby
def greet
  yield "Alice"
end
greet { |name| puts "Hello, #{name}!" }
```

## متوسط
```ruby
[1, 2, 3, 4, 5].map { |x| x * 2 }
[1, 2, 3, 4, 5].select(&:even?)
[1, 2, 3, 4, 5].reduce(:+)
```

### ۴. Procs/Lambdas/Closures
```ruby
proc1 = proc { |x| x * 2 }
lambda1 = lambda { |x| x * 2 }

def counter
  count = 0
  -> { count += 1; count }
end
```

## سخت
```ruby
class DataPipeline
  def initialize(data)
    @data = data
  end
  def transform(&block)
    @data = @data.map(&block)
    self
  end
  def filter(&block)
    @data = @data.select(&block)
    self
  end
  def to_a
    @data.to_a
  end
end
```

### ۶. Lazy + Fibers
```ruby
(1..Float::INFINITY).lazy.map { |x| x * 2 }.take(5).to_a

def generator
  Fiber.new do
    i = 0
    loop do
      Fiber.yield i
      i += 1
    end
  end
end
```
