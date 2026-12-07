# پاسخ تمرین‌های جلسه ۳۴

## آسان
```ruby
fiber = Fiber.new do
  Fiber.yield 1
  Fiber.yield 2
end
fiber.resume  # => 1
fiber.resume  # => 2
```

### ۲. با parameters
```ruby
fiber = Fiber.new do |a, b|
  Fiber.yield a + b
end
fiber.resume(3, 4)  # => 7
```

## متوسط
```ruby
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

### ۴. Fibonacci
```ruby
def fibonacci_generator
  Fiber.new do
    a, b = 0, 1
    loop do
      Fiber.yield a
      a, b = b, a + b
    end
  end
end
```

## سخت
```ruby
fiber1 = Fiber.new do
  3.times { |i| puts "F1: #{i}"; Fiber.yield }
end
fiber2 = Fiber.new do
  3.times { |i| puts "F2: #{i}"; Fiber.yield }
end
3.times { fiber1.resume; fiber2.resume }
```

### ۶. FiberEnumerator
```ruby
class FiberEnumerator
  def initialize(&block)
    @fiber = Fiber.new(&block)
  end
  def next
    @fiber.resume
  rescue FiberError
    nil
  end
end
```
