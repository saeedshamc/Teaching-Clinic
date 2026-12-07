# جلسه ۲۴ — Closures و Binding

## اهداف یادگیری
- Closure چیست
- Binding و scope
- Closures در عمل
- Practical closure patterns
- Closure pitfalls

## Closure چیست؟

Closure یک function است که environment خودش را "یاد" می‌گیرد — متغیرهایی که در زمان تعریف در دسترس بودند.

```ruby
# closure captures surrounding scope
def make_counter
  count = 0
  -> { count += 1 }
end

counter = make_counter
puts counter.call  # => 1
puts counter.call  # => 2
puts counter.call  # => 3
# count is captured — persists between calls
```

## Binding و Scope

```ruby
# binding — environment that closure captures
def outer
  x = 10
  y = 20
  -> { x + y }
end

closure = outer
puts closure.call  # => 30
# x and y are captured

# closures can modify captured variables
def counter
  count = 0
  -> { count += 1 }
end

c = counter
c.call  # => 1
c.call  # => 2
# count persists
```

## Closures در عمل

### Factory Pattern

```ruby
# factory creates closures with different state
def make_multiplier(factor)
  ->(x) { x * factor }
end

double = make_multiplier(2)
triple = make_multiplier(3)

puts double.call(5)  # => 10
puts triple.call(5)  # => 15
```

### Memoization

```ruby
# memoize with closure
def memoize(&block)
  cache = {}
  ->(key) do
    cache[key] ||= block.call(key)
  end
end

expensive = memoize do |n|
  puts "Computing #{n}..."
  sleep(0.1)
  n * n
end

puts expensive.call(5)
puts expensive.call(5)  # cached
```

### Event Handlers

```ruby
# event handlers as closures
class EventEmitter
  def initialize
    @callbacks = Hash.new { |h, k| h[k] = [] }
  end

  def on(event, &callback)
    @callbacks[event] << callback
  end

  def emit(event, *args)
    @callbacks[event].each { |cb| cb.call(*args) }
  end
end

emitter = EventEmitter.new
emitter.on(:click) { |x, y| puts "Clicked at #{x}, #{y}" }
emitter.emit(:click, 100, 200)
```

## Closure Pitfalls

### Loop Variable Capture

```ruby
# problem — all closures capture same variable
def create_functions
  funcs = []
  3.times do |i|
    funcs << -> { i }
  end
  funcs
end

funcs = create_functions
funcs.each { |f| puts f.call }  # => 2, 2, 2 (all same!)

# solution — capture value in local variable
def create_functions_fixed
  funcs = []
  3.times do |i|
    value = i  # local copy
    funcs << -> { value }
  end
  funcs
end

funcs = create_functions_fixed
funcs.each { |f| puts f.call }  # => 0, 1, 2
```

### Memory Leaks

```ruby
# closures keep references alive
def create_closure
  large_data = "x" * 1_000_000  # large object
  -> { large_data }  # closure holds reference
end

closure = create_closure
# large_data stays in memory as long as closure exists
```

## Practical Patterns

### Iterator Factory

```ruby
# factory for iterators
def range_iterator(start, finish)
  -> do
    current = start
    -> { 
      if current <= finish
        result = current
        current += 1
        result
      else
        nil
      end
    }
  end.call
end

iter = range_iterator(1, 5)
while (value = iter.call)
  puts value
end
```

### Stateful Processor

```ruby
# stateful processor with closure
def create_processor
  count = 0
  total = 0

  ->(value) do
    count += 1
    total += value
    { count: count, total: total, average: total.to_f / count }
  end
end

processor = create_processor
5.times do |i|
  result = processor.call(i + 1)
  puts "#{result[:count]}: #{result[:total]} (avg: #{result[:average].round(2)})"
end
```

## Closures vs Methods

```ruby
# closures capture state — methods don't
def make_adder(n)
  ->(x) { x + n }
end

add5 = make_adder(5)
puts add5.call(10)  # => 15

# methods can't capture local state easily
class Adder
  def initialize(n)
    @n = n
  end
  def add(x)
    x + @n
  end
end

adder = Adder.new(5)
puts adder.add(10)  # => 15
# Both work, but closure is simpler for one-off use
```

## Performance Tips

```ruby
# closures have memory overhead — they keep environment alive
# but are useful for callbacks and factories

# for simple cases, prefer methods
# for callbacks and factories, closures are ideal

# avoid creating many closures in hot loops
```

## کد این جلسه

`code/main.rb` — دمو closures.
