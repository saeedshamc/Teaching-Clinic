# جلسه ۲۲ — Block Passing Demo
puts "=== Block Passing Demo ==="

# Block passing
puts "\n--- Block Passing ---"
def outer
  inner { |x| yield(x) }
end

def inner
  yield 42
end

outer { |x| puts "Got #{x}" }

# Explicit block passing
puts "\n--- Explicit Block Passing ---"
def outer_explicit(&block)
  inner_explicit(&block)
end

def inner_explicit
  yield 42
end

outer_explicit { |x| puts "Got #{x}" }

# Block forwarding with logging
puts "\n--- Block Forwarding ---"
def logged_method(&block)
  puts "  Before"
  result = method_b(&block)
  puts "  After"
  result
end

def method_b
  yield "World"
end

logged_method { |msg| puts "Block got: #{msg}" }

# Block arity
puts "\n--- Block Arity ---"
def check_arity(&block)
  puts "  Block arity: #{block.arity}"
end

check_arity { |x| x }
check_arity { |x, y| x + y }
check_arity { |*args| args }
check_arity { |x, y = 1| x + y }

# Block vs Proc in method calls
puts "\n--- Block vs Proc ---"
def with_yield
  yield 5
end

with_yield { |x| puts "  Block: #{x}" }
with_yield(&proc { |x| puts "  Proc: #{x}" })
with_yield(&->(x) { puts "  Lambda: #{x}" })

# Blocks in enumerable methods
puts "\n--- Enumerable Blocks ---"
doubled = [1, 2, 3].map { |x| x * 2 }
puts "  map: #{doubled.inspect}"

odds = [1, 2, 3, 4, 5].select { |x| x.odd? }
puts "  select odd: #{odds.inspect}"

["a", "b", "c"].each_with_index { |item, i| puts "  #{i}: #{item}" }

words = ["banana", "apple", "cherry"]
sorted = words.sort_by { |w| w.length }
puts "  sort_by length: #{sorted.inspect}"

sum = [1, 2, 3, 4, 5].inject { |acc, x| acc + x }
puts "  inject sum: #{sum}"

# Block return behavior
puts "\n--- Block Return ---"
def process
  result = yield
  puts "  Block returned: #{result}"
  result
end

process { "Hello" }
process { 42 }
process { [1, 2, 3] }

# Callback pattern
puts "\n--- Callback Pattern ---"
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
emitter.on(:click) { |x, y| puts "  Clicked at #{x}, #{y}" }
emitter.on(:click) { |x, y| puts "  Another handler" }
emitter.emit(:click, 100, 200)

# Decorator pattern
puts "\n--- Decorator Pattern ---"
def with_logging(&block)
  puts "  Before"
  result = yield
  puts "  After"
  result
end

result = with_logging do
  puts "  Doing work..."
  "result"
end
puts "  Result: #{result}"

# Transaction pattern
puts "\n--- Transaction Pattern ---"
def transaction(&block)
  begin
    yield
    puts "  Committed"
  rescue => e
    puts "  Rolled back: #{e.message}"
  end
end

transaction do
  puts "    Doing work..."
end

transaction do
  puts "    Doing work..."
  raise "Error" if rand > 0.5
end

puts "\nSESSION22-OK"
