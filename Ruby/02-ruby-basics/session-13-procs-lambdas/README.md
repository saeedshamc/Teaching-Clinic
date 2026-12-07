# جلسه ۱۳ — Procs و Lambdas

## اهداف یادگیری
- Proc چیست
- Lambda چیست
- تفاوت Proc vs Lambda
- Closures
- Practical use cases
- Performance tips

## Proc vs Lambda

```ruby
# proc — loose arity, returns from enclosing method
proc_obj = proc { |x, y| x + y }
proc_obj.call(1)      # => 2 (y = nil)
proc_obj.call(1, 2)   # => 3
proc_obj.call(1, 2, 3) # => 3 (extra args ignored)

# lambda — strict arity, returns from itself
lambda_obj = lambda { |x, y| x + y }
lambda_obj.call(1)      # ArgumentError!
lambda_obj.call(1, 2)   # => 3
lambda_obj.call(1, 2, 3) # ArgumentError!

# or use -> syntax
lambda_obj = ->(x, y) { x + y }
```

## Closures

```ruby
# closures capture their environment
def counter
  count = 0
  -> { count += 1 }
end

c = counter
puts c.call  # => 1
puts c.call  # => 2
puts c.call  # => 3

# closure with block
def with_timing
  start = Time.now
  -> { Time.now - start }
end

elapsed = with_timing
sleep(0.1)
puts "Elapsed: #{elapsed.call}"
```

## Practical Use Cases

### Callbacks

```ruby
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
emitter.on(:click) { |x, y| puts "Another handler" }
emitter.emit(:click, 100, 200)
```

### Memoization

```ruby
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

puts expensive.call(5)  # Computing 5...
puts expensive.call(5)  # no computation, cached
puts expensive.call(6)  # Computing 6...
```

### Partial Application

```ruby
# curry-like behavior
def add(a, b)
  a + b
end

add_five = ->(b) { add(5, b) }
puts add_five.call(3)  # => 8

# or use proc
add_five = proc { |b| add(5, b) }
puts add_five.call(3)  # => 8
```

### Method Objects

```ruby
class User
  attr_reader :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end

  def adult?
    @age >= 18
  end
end

user = User.new("Alice", 30)

# method as proc
adult_check = user.method(:adult?)
puts adult_check.call  # => true

# or use &: symbol
users = [user]
adults = users.select(&:adult?)
puts adults.inspect
```

## Lambda vs Proc in Practice

```ruby
# when to use lambda
# - strict arity checking
# - returns from itself (not enclosing method)
# - safer for callbacks

# when to use proc
# - flexible arity
# - returns from enclosing method (like blocks)
# - more lenient

# blocks are essentially procs
def each_item
  [1, 2, 3].each { |x| puts x }
end
```

## Proc.new vs proc vs lambda

```ruby
# Proc.new (deprecated in Ruby 3.0)
# proc_obj = Proc.new { |x| x * 2 }

# proc (preferred)
proc_obj = proc { |x| x * 2 }

# lambda
lambda_obj = lambda { |x| x * 2 }
# or
lambda_obj = ->(x) { x * 2 }
```

## Performance

```ruby
# procs and lambdas are objects — have overhead
# but useful for abstraction

# for simple cases, blocks are faster
# for complex cases, procs provide flexibility

# avoid creating procs in hot loops
# cache them if possible
```

## کد این جلسه

`code/main.rb` — دمو procs و lambdas.
