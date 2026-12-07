# جلسه ۲۳ — Procs/Lambdas Advanced Demo
puts "=== Procs/Lambdas Advanced ==="

# Proc vs Lambda arity
puts "\n--- Proc vs Lambda ---"
proc1 = proc { |x, y = 0| x + y }
puts "proc1.call(1): #{proc1.call(1)}"
puts "proc1.call(1,2): #{proc1.call(1, 2)}"
puts "proc1.call(1,2,3): #{proc1.call(1, 2, 3)}"

lambda_obj = ->(x, y = 0) { x + y }
puts "lambda.call(1): #{lambda_obj.call(1)}"
puts "lambda.call(1,2): #{lambda_obj.call(1, 2)}"
begin
  lambda_obj.call(1, 2, 3)
rescue ArgumentError => e
  puts "lambda.call(1,2,3): ArgumentError"
end

# Return behavior
puts "\n--- Return Behavior ---"
def test_proc
  proc_obj = proc { return "from proc" }
  proc_obj.call
  "after proc"
end
puts "test_proc: #{test_proc}"

def test_lambda
  lambda_obj = -> { return "from lambda" }
  lambda_obj.call
  "after lambda"
end
puts "test_lambda: #{test_lambda}"

# Arity
puts "\n--- Arity ---"
puts "proc { |x| }.arity: #{proc { |x| }.arity}"
puts "proc { |x, y| }.arity: #{proc { |x, y| }.arity}"
puts "proc { |x, y = 1| }.arity: #{proc { |x, y = 1| }.arity}"
puts "proc { |*args| }.arity: #{proc { |*args| }.arity}"
puts "->(x) {}.arity: #{->(x) {}.arity}"
puts "->(x, y = 1) {}.arity: #{->(x, y = 1) {}.arity}"

# Curry
puts "\n--- Curry ---"
def curry(&block)
  ->(arg) do
    ->(*args) { block.call(arg, *args) }
  end
end

add = ->(a, b) { a + b }
add_five = curry(&add).call(5)
puts "add_five.call(3): #{add_five.call(3)}"

# Multi-argument curry
def curry3(&block)
  ->(a) do
    ->(b) do
      ->(c) { block.call(a, b, c) }
    end
  end
end

add3 = curry3 { |a, b, c| a + b + c }
puts "add3.call(1).call(2).call(3): #{add3.call(1).call(2).call(3)}"

# Lambda composition
puts "\n--- Composition ---"
compose = ->(f, g) { ->(x) { f.call(g.call(x)) } }
double = ->(x) { x * 2 }
increment = ->(x) { x + 1 }
inc_then_double = compose.call(double, increment)
puts "inc_then_double.call(5): #{inc_then_double.call(5)}"

# Method objects
puts "\n--- Method Objects ---"
class Calculator
  def add(a, b) = a + b
  def multiply(a, b) = a * b
  def divide(a, b) = a / b
end

calc = Calculator.new
add_method = calc.method(:add)
mul_method = calc.method(:multiply)

puts "add_method.call(3,4): #{add_method.call(3, 4)}"
puts "mul_method.call(3,4): #{mul_method.call(3, 4)}"
puts "add_method.is_a?(Method): #{add_method.is_a?(Method)}"
puts "add_method.owner: #{add_method.owner}"
puts "add_method.arity: #{add_method.arity}"

# Method objects in blocks
puts "\n--- Method Objects in Blocks ---"
[1, 2, 3].each(&method(:puts))

# Callback registry
puts "\n--- Callback Registry ---"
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
end

registry = CallbackRegistry.new
registry.register(:save) { |data| puts "  Saved: #{data}" }
registry.register(:save) { |data| puts "  Backup: #{data}" }
registry.register(:error) { |msg| puts "  Error: #{msg}" }

registry.trigger(:save, "user_data")
registry.trigger(:error, "connection_failed")

# Memoization
puts "\n--- Memoization ---"
def memoize(&block)
  cache = {}
  ->(key) do
    cache[key] ||= block.call(key)
  end
end

expensive = memoize do |n|
  puts "  Computing #{n}..."
  sleep(0.05)
  n * n
end

puts "expensive(5): #{expensive.call(5)}"
puts "expensive(5) again: #{expensive.call(5)}"
puts "expensive(6): #{expensive.call(6)}"

# Lazy evaluation
puts "\n--- Lazy Evaluation ---"
def lazy(&block)
  -> { block.call }
end

result = lazy do
  puts "  Computing..."
  42
end

puts "Before calling"
puts "result.call: #{result.call}"
puts "After calling"

puts "\nSESSION23-OK"
