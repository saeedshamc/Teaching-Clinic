# جلسه ۳۴ — Fibers

## اهداف یادگیری
- Fiber چیست و چه تفاوتی با Thread دارد
- Fiber.new و resume/yield
- Fiber برای cooperative multitasking
- Fiber برای generator-like behavior
- Practical use cases

## Fiber چیست؟

Fiber یک **lightweight thread** است که cooperative multitasking را پشتیبانی می‌کند. برخلاف Thread که preemptive است، Fiber cooperative است — باید صراحتاً control را yield کند.

## Fiber.new و resume/yield

```ruby
# basic fiber
fiber = Fiber.new do
  puts "Fiber started"
  Fiber.yield 1
  puts "Fiber resumed"
  Fiber.yield 2
  puts "Fiber finished"
  3
end

puts "Before resume"
fiber.resume  # => 1
puts "After first resume"
fiber.resume  # => 2
puts "After second resume"
result = fiber.resume  # => 3
puts "Final result: #{result}"

# Fiber with parameters
fiber = Fiber.new do |a, b|
  sum = a + b
  Fiber.yield sum
  product = a * b
  product
end

puts fiber.resume(3, 4)  # => 7
puts fiber.resume        # => 12

# Fiber yielding multiple values
fiber = Fiber.new do
  Fiber.yield [1, 2, 3]
  Fiber.yield "hello"
end

puts fiber.resume.inspect  # => [1, 2, 3]
puts fiber.resume          # => "hello"
```

## Fiber برای Generator

```ruby
# custom generator with Fiber
def generator
  Fiber.new do
    i = 0
    loop do
      Fiber.yield i
      i += 1
    end
  end
end

gen = generator
puts gen.resume  # => 0
puts gen.resume  # => 1
puts gen.resume  # => 2

# fibonacci generator
def fibonacci_generator
  Fiber.new do
    a, b = 0, 1
    loop do
      Fiber.yield a
      a, b = b, a + b
    end
  end
end

fib = fibonacci_generator
10.times { puts fib.resume }
# => 0
#    1
#    1
#    2
#    3
#    5
#    8
#    13
#    21
#    34
```

## Fiber برای Cooperative Multitasking

```ruby
# two fibers interleaving
fiber1 = Fiber.new do
  3.times do |i|
    puts "Fiber1: #{i}"
    Fiber.yield
  end
end

fiber2 = Fiber.new do
  3.times do |i|
    puts "Fiber2: #{i}"
    Fiber.yield
  end
end

puts "--- Interleaved execution ---"
3.times do
  fiber1.resume
  fiber2.resume
end

# output:
# Fiber1: 0
# Fiber2: 0
# Fiber1: 1
# Fiber2: 1
# Fiber1: 2
# Fiber2: 2
```

## Fiber.alive? و Fiber#transfer

```ruby
# check if fiber is alive
fiber = Fiber.new do
  Fiber.yield 1
  Fiber.yield 2
end

puts fiber.alive?  # => true
fiber.resume       # => 1
puts fiber.alive?  # => true
fiber.resume       # => 2
puts fiber.alive?  # => false

# Fiber.transfer — non-local transfer
fiber1 = Fiber.new do
  puts "Fiber1 start"
  Fiber.yield
  puts "Fiber1 end"
end

fiber2 = Fiber.new do
  puts "Fiber2 start"
  fiber1.transfer
  puts "Fiber2 end"
end

fiber2.resume
# => Fiber2 start
#    Fiber1 start
#    (fiber1 ends, returns to fiber2)
#    Fiber2 end
```

## Fiber در Enumerator

```ruby
# Fiber-based enumerator
class FiberEnumerator
  def initialize(&block)
    @fiber = Fiber.new(&block)
  end

  def next
    @fiber.resume
  end

  def each(&block)
    loop do
      value = @fiber.resume
      block.call(value)
    rescue FiberError
      break
    end
  end
end

# use it
enum = FiberEnumerator.new do
  i = 0
  loop do
    Fiber.yield i
    i += 1
  end
end

5.times { puts enum.next }
```

## Practical Use Cases

### Generator Pattern

```ruby
# lazy sequence generator
def lazy_range(start, step = 1)
  Fiber.new do
    current = start
    loop do
      Fiber.yield current
      current += step
    end
  end
end

gen = lazy_range(10, 2)
puts gen.resume  # => 10
puts gen.resume  # => 12
puts gen.resume  # => 14
```

### Stateful Iterator

```ruby
# stateful iterator
class StatefulIterator
  def initialize(collection)
    @collection = collection
    @index = 0
    @fiber = Fiber.new do
      loop do
        if @index < @collection.length
          Fiber.yield @collection[@index]
          @index += 1
        else
          break
        end
      end
    end
  end

  def next
    @fiber.resume
  rescue FiberError
    nil
  end
end

iter = StatefulIterator.new([1, 2, 3])
puts iter.next  # => 1
puts iter.next  # => 2
puts iter.next  # => 3
puts iter.next  # => nil
```

### Pipeline Pattern

```ruby
# fiber-based pipeline
def pipeline(*stages)
  fibers = stages.map do |stage|
    Fiber.new do |input|
      Fiber.yield process(stage, input)
    end
  end

  fibers
end

def process(stage, input)
  # apply stage transformation
  input * 2
end
```

## کد این جلسه

`code/main.rb` — دمو Fibers.
