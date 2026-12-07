# پروژهٔ جلسه ۲۵ — Function Library Solution
puts "=== Function Library ==="

# Function library
class FunctionLibrary
  def self.curry2(&block)
    ->(a) { ->(b) { block.call(a, b) } }
  end

  def self.curry3(&block)
    ->(a) { ->(b) { ->(c) { block.call(a, b, c) } } }
  end

  def self.partial(func, *fixed_args)
    ->(*args) { func.call(*fixed_args, *args) }
  end

  def self.compose(*funcs)
    funcs.reverse.reduce { |acc, f| ->(x) { f.call(acc.call(x)) } }
  end

  def self.pipe(*funcs)
    ->(x) { funcs.reduce(x) { |acc, f| f.call(acc) } }
  end
end

# Math functions
class MathLib
  def self.add(a, b) = a + b
  def self.multiply(a, b) = a * b
  def self.subtract(a, b) = a - b
  def self.divide(a, b) = a / b
  def self.power(a, b) = a**b
end

# String functions
class String
  def self.upcase(s) = s.upcase
  def self.reverse(s) = s.reverse
  def self.exclaim(s) = "#{s}!"
  def self.shout(s) = "#{s.upcase}!"
end

# Test curry
puts "Curry:"
add_curried = FunctionLibrary.curry2(&->(a, b) { MathLib.add(a, b) })
add5 = add_curried.call(5)
puts "  add5.call(3): #{add5.call(3)}"

multiply_curried = FunctionLibrary.curry3(&->(a, b, c) { MathLib.multiply(MathLib.multiply(a, b), c) })
multiply_by_2 = multiply_curried.call(2)
multiply_by_2_by_3 = multiply_by_2.call(3)
puts "  multiply_by_2_by_3.call(4): #{multiply_by_2_by_3.call(4)}"

# Test partial application
puts "\nPartial application:"
add5_partial = FunctionLibrary.partial(->(a, b) { MathLib.add(a, b) }, 5)
puts "  add5_partial.call(3): #{add5_partial.call(3)}"

# Test composition
puts "\nComposition:"
transform = FunctionLibrary.pipe(
  ->(s) { String.upcase(s.to_s) },
  ->(s) { String.reverse(s) },
  ->(s) { String.exclaim(s) }
)
puts "  transform.call('hello'): #{transform.call("hello")}"

double = ->(x) { x * 2 }
increment = ->(x) { x + 1 }
twice_increment = FunctionLibrary.compose(increment, increment)
puts "  twice_increment.call(5): #{twice_increment.call(5)}"

# Validation pipeline
puts "\nValidation pipeline:"
def validate(field, rule, &block)
  ->(value) { block.call(value) }
end

validators = {
  email: validate(:email, :format) { |v| v.include?("@") },
  phone: validate(:phone, :format) { |v| v.match?(/\d{3}-\d{3}-\d{4}/) },
  age: validate(:age, :range) { |v| v >= 0 && v <= 150 }
}

puts "  email valid: #{validators[:email].call("user@example.com")}"
puts "  email invalid: #{validators[:email].call("invalid")}"
puts "  phone valid: #{validators[:phone].call("123-456-7890")}"
puts "  age valid: #{validators[:age].call(25)}"
puts "  age invalid: #{validators[:age].call(-5)}"

# Event handlers with curry
puts "\nEvent handlers:"
def on(event, &callback)
  ->(*args) { callback.call(*args) }
end

handlers = {
  click: on(:click) { |x, y| puts "  Clicked at #{x}, #{y}" },
  hover: on(:hover) { |x, y| puts "  Hovered at #{x}, #{y}" }
}

handlers[:click].call(100, 200)
handlers[:hover].call(150, 250)

puts "\nPROJECT-COMPLETE"
