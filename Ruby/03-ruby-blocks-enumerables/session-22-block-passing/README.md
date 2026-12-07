# جلسه ۲۲ — Block Passing و Arity

## اهداف یادگیری
- پاس دادن block به متد دیگر
- &block forwarding
- Block arity (تعداد پارامترها)
- Blocks در متدهای مختلف
- Block vs Proc در contextهای مختلف
- Practical patterns

## پاس دادن Block

```ruby
# implicit block passing
def outer
  inner { |x| yield(x) }
end

def inner
  yield 42
end

outer { |x| puts "Got #{x}" }

# explicit block passing
def outer_explicit(&block)
  inner_explicit(&block)
end

def inner_explicit
  yield 42
end

outer_explicit { |x| puts "Got #{x}" }
```

## &block Forwarding

```ruby
# forward block to another method
def method_a(&block)
  method_b(&block)
end

def method_b
  yield "Hello"
end

method_a { |msg| puts msg }

# forward with additional logic
def logged_method(&block)
  puts "Before"
  result = method_b(&block)
  puts "After"
  result
end

def method_b
  yield "World"
end

logged_method { |msg| puts "Block got: #{msg}" }
```

## Block Arity

```ruby
# block arity = تعداد پارامترهای مورد انتظار
proc1 = proc { |x| x }
puts "proc1 arity: #{proc1.arity}"  # => 1

proc2 = proc { |x, y| x + y }
puts "proc2 arity: #{proc2.arity}"  # => 2

proc3 = proc { |*args| args }
puts "proc3 arity: #{proc3.arity}"  # => -1 (variable)

lambda1 = ->(x) { x }
puts "lambda1 arity: #{lambda1.arity}"  # => 1

# block arity در متد
def check_arity(&block)
  puts "Block arity: #{block.arity}"
end

check_arity { |x| x }
check_arity { |x, y| x + y }
check_arity { |*args| args }
```

## Block vs Proc در Method Calls

```ruby
# block در متد call — implicit
[1, 2, 3].each { |x| puts x }

# proc در متد call — explicit
proc_obj = proc { |x| puts x }
[1, 2, 3].each(&proc_obj)

# lambda در متد call — explicit
lambda_obj = ->(x) { puts x }
[1, 2, 3].each(&lambda_obj)

# block به متد که yield می‌کند
def with_yield
  yield 5
end

with_yield { |x| puts "Block: #{x}" }
with_yield(&proc { |x| puts "Proc: #{x}" })
with_yield(&->(x) { puts "Lambda: #{x}" })
```

## Blocks در Enumerable Methods

```ruby
# blocks در map
doubled = [1, 2, 3].map { |x| x * 2 }

# blocks در select
odds = [1, 2, 3, 4, 5].select { |x| x.odd? }

# blocks در each_with_index
["a", "b", "c"].each_with_index { |item, i| puts "#{i}: #{item}" }

# blocks در sort_by
words = ["banana", "apple", "cherry"]
sorted = words.sort_by { |w| w.length }

# blocks در inject/reduce
sum = [1, 2, 3, 4, 5].inject { |acc, x| acc + x }
product = [1, 2, 3, 4, 5].inject(1) { |acc, x| acc * x }
```

## Block Return Behavior

```ruby
# block return value
def process
  result = yield
  puts "Block returned: #{result}"
  result
end

process { "Hello" }
process { 42 }
process { [1, 2, 3] }

# block return در nested calls
def outer
  result = inner { "from block" }
  puts "Outer got: #{result}"
end

def inner
  yield
end

outer
```

## Practical Patterns

### Callback Pattern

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
emitter.emit(:click, 100, 200)
```

### Decorator Pattern

```ruby
# decorator با block
def with_logging(&block)
  puts "Before"
  result = yield
  puts "After"
  result
end

result = with_logging do
  puts "Doing work..."
  "result"
end
puts "Result: #{result}"
```

### Transaction Pattern

```ruby
# transaction با block
def transaction(&block)
  begin
    yield
    puts "Committed"
  rescue => e
    puts "Rolled back: #{e.message}"
  end
end

transaction do
  puts "  Doing work..."
  raise "Error" if rand > 0.5
end
```

## Performance Tips

```ruby
# blocks are fast for simple cases
# but blocks passed to methods have overhead

# prefer blocks over procs for simple iteration
# use procs for complex callback scenarios

# avoid creating many small blocks in hot loops
```

## کد این جلسه

`code/main.rb` — دمو block passing.
