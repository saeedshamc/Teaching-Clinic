# پروژهٔ جلسه ۲۳ — Proc Library Solution
puts "=== Proc Library ==="

class Calculator
  def add(a, b) = a + b
  def multiply(a, b) = a * b
end

# Proc library
class ProcLibrary
  def self.compose(*funcs)
    funcs.reverse.reduce { |acc, f| ->(x) { f.call(acc.call(x)) } }
  end

  def self.pipe(*funcs)
    ->(x) { funcs.reduce(x) { |acc, f| f.call(acc) } }
  end

  def self.curry(&block)
    ->(arg) do
      ->(*args) { block.call(arg, *args) }
    end
  end

  def self.memoize(&block)
    cache = {}
    ->(key) { cache[key] ||= block.call(key) }
  end

  def self.lazy(&block)
    -> { block.call }
  end
end

# Function library
class FunctionLibrary
  def self.double(x) = x * 2
  def self.increment(x) = x + 1
  def self.square(x) = x * x
  def self.upcase(s) = s.upcase
  def self.reverse(s) = s.reverse
  def self.exclaim(s) = "#{s}!"
end

# Test composition
puts "Composition:"
double = ->(x) { FunctionLibrary.double(x) }
increment = ->(x) { FunctionLibrary.increment(x) }
square = ->(x) { FunctionLibrary.square(x) }

inc_then_double = ProcLibrary.compose(double, increment)
puts "  inc_then_double.call(5): #{inc_then_double.call(5)}"

transform = ProcLibrary.pipe(
  ->(x) { FunctionLibrary.upcase(x.to_s) },
  ->(s) { FunctionLibrary.reverse(s) },
  ->(s) { FunctionLibrary.exclaim(s) }
)
puts "  transform.call('hello'): #{transform.call("hello")}"

# Test curry
puts "\nCurry:"
add = ->(a, b) { a + b }
add_five = ProcLibrary.curry(&add).call(5)
puts "  add_five.call(3): #{add_five.call(3)}"

multiply = ->(a, b, c) { a * b * c }
multiply_by_2 = ProcLibrary.curry(&multiply).call(2)
multiply_by_2_by_3 = ->(c) { multiply_by_2.call(3, c) }
puts "  multiply_by_2_by_3.call(4): #{multiply_by_2_by_3.call(4)}"

# Test memoization
puts "\nMemoization:"
expensive = ProcLibrary.memoize do |n|
  puts "  Computing #{n}..."
  sleep(0.05)
  n * n
end

puts "  expensive(10): #{expensive.call(10)}"
puts "  expensive(10) again: #{expensive.call(10)}"
puts "  expensive(20): #{expensive.call(20)}"

# Test lazy
puts "\nLazy:"
lazy_result = ProcLibrary.lazy do
  puts "  Computing..."
  42
end
puts "  Before calling"
puts "  lazy_result.call: #{lazy_result.call}"
puts "  After calling"

# Method objects
puts "\nMethod objects:"
calc = Calculator.new
add_method = calc.method(:add)
mul_method = calc.method(:multiply)
puts "  add_method.call(3,4): #{add_method.call(3, 4)}"
puts "  mul_method.call(3,4): #{mul_method.call(3, 4)}"
puts "  add_method.owner: #{add_method.owner}"

puts "\nPROJECT-COMPLETE"
