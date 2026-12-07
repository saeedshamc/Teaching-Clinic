# جلسه ۲۳ — Procs و Lambdas پیشرفته

## اهداف یادگیری
- Proc vs Lambda در عمق
- Arity و argument handling
- Curry و partial application
- Method objects
- Proc composition
- Practical patterns

## Proc vs Lambda در عمق

```ruby
# Proc — loose arity, lenient
proc_obj = proc { |x, y| x + y }
proc_obj.call(1)        # y = nil → error? No, y = nil, 1 + nil = error
# Actually: proc { |x, y| x + y }.call(1) => nil + nil issue
# Let's be precise:

proc1 = proc { |x, y = 0| x + y }
proc1.call(1)      # => 1 (y defaults to 0)
proc1.call(1, 2)   # => 3
proc1.call(1, 2, 3) # => 3 (extra ignored)

# Lambda — strict arity
lambda_obj = ->(x, y = 0) { x + y }
lambda_obj.call(1)      # => 1
lambda_obj.call(1, 2)   # => 3
lambda_obj.call(1, 2, 3) # ArgumentError!

# return behavior difference
def test_proc
  proc_obj = proc { return "from proc" }
  proc_obj.call
  "after proc"
end
# proc returns from enclosing method!

def test_lambda
  lambda_obj = -> { return "from lambda" }
  lambda_obj.call
  "after lambda"
end
# lambda returns from itself only
```

## Arity

```ruby
# proc arity
proc { |x| }.arity        # => 1
proc { |x, y| }.arity     # => 2
proc { |x, y = 1| }.arity # => -2 (optional)
proc { |*args| }.arity    # => -1 (variable)
proc { |x, *args| }.arity # => -2

# lambda arity
->(x) {}.arity        # => 1
->(x, y) {}.arity     # => 2
->(x, y = 1) {}.arity # => -2
->(*args) {}.arity    # => -1
->(x, *args) {}.arity # => -2

# method arity
def method1(a); end
method1.method(:method1).arity  # => 1

def method2(a, b = 1); end
method2.method(:method2).arity  # => -2
```

## Curry و Partial Application

```ruby
# manual curry
def curry(&block)
  ->(arg) do
    ->(*args) { block.call(arg, *args) }
  end
end

add = ->(a, b) { a + b }
add_five = curry(&add).call(5)
puts add_five.call(3)  # => 8

# or simpler partial application
add_five = ->(b) { add.call(5, b) }
puts add_five.call(3)  # => 8

# multi-argument curry
def curry3(&block)
  ->(a) do
    ->(b) do
      ->(c) { block.call(a, b, c) }
    end
  end
end

add3 = curry3 { |a, b, c| a + b + c }
puts add3.call(1).call(2).call(3)  # => 6

# lambda composition
compose = ->(f, g) { ->(x) { f.call(g.call(x)) } }
double = ->(x) { x * 2 }
increment = ->(x) { x + 1 }
inc_then_double = compose.call(double, increment)
puts inc_then_double.call(5)  # => 12
```

## Method Objects

```ruby
# method as object
class Calculator
  def add(a, b) = a + b
  def multiply(a, b) = a * b
  def divide(a, b) = a / b
end

calc = Calculator.new
add_method = calc.method(:add)
mul_method = calc.method(:multiply)

puts add_method.call(3, 4)      # => 7
puts mul_method.call(3, 4)      # => 12
puts add_method.is_a?(Method)   # => true
puts add_method.owner           # => Calculator

# method objects with &: syntax
users = [{name: "Alice"}, {name: "Bob"}]
puts users.map { |u| u[:name].upcase }.inspect

# method objects in blocks
[1, 2, 3].each(&method(:puts))
```

## Proc Composition

```ruby
# compose functions
compose = ->(f, g) { ->(x) { f.call(g.call(x)) } }

# pipe functions
pipe = ->(*funcs) { ->(x) { funcs.reverse.reduce(x) { |acc, f| f.call(acc) } } }

# example
upcase = ->(s) { s.upcase }
reverse = ->(s) { s.reverse }
exclaim = ->(s) { "#{s}!" }

transform = pipe.call(upcase, reverse, exclaim)
puts transform.call("hello")  # => "!OLLEH"

# or compose
transform2 = compose.call(exclaim, compose.call(reverse, upcase))
puts transform2.call("hello")  # => "!OLLEH"
```

## Practical Patterns

### Callback Registry

```ruby
class CallbackRegistry
  def initialize
    @callbacks = Hash.new { |h, k| h[k] = [] }
  end

  def register(event, &callback)
    @callbacks[event] << callback
  end

  def trigger(event, *args)
    @callbacks[event].each { |cb| cb.call(*args) }
  end

  def clear(event)
    @callbacks[event].clear
  end
end

registry = CallbackRegistry.new
registry.register(:save) { |data| puts "Saved: #{data}" }
registry.register(:save) { |data| puts "Backup: #{data}" }
registry.register(:error) { |msg| puts "Error: #{msg}" }

registry.trigger(:save, "user_data")
registry.trigger(:error, "connection_failed")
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

puts expensive.call(5)
puts expensive.call(5)  # cached
puts expensive.call(6)
```

### Lazy Evaluation

```ruby
def lazy(&block)
  -> { block.call }
end

result = lazy do
  puts "Computing..."
  42
end

puts "Before calling"
puts result.call
puts "After calling"
```

## Performance Tips

```ruby
# procs/lambdas are objects — have allocation overhead
# but useful for abstraction and callbacks

# for simple cases, blocks are faster
# for complex cases, procs provide flexibility

# cache procs if creating them in hot loops
```

## کد این جلسه

`code/main.rb` — دمو procs/lambdas پیشرفته.
