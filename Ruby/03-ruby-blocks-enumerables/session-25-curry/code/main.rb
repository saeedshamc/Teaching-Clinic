# جلسه ۲۵ — Curry و Partial Application Demo
puts "=== Curry و Partial Application ==="

# Simple curry
puts "\n--- Simple Curry ---"
def curry2(&block)
  ->(a) do
    ->(b) { block.call(a, b) }
  end
end

add = curry2 { |a, b| a + b }
add5 = add.call(5)
puts "add5.call(3): #{add5.call(3)}"

# Multi-argument curry
puts "\n--- Multi-Argument Curry ---"
def curry3(&block)
  ->(a) do
    ->(b) do
      ->(c) { block.call(a, b, c) }
    end
  end
end

add3 = curry3 { |a, b, c| a + b + c }
puts "add3.call(1).call(2).call(3): #{add3.call(1).call(2).call(3)}"

def curry4(&block)
  ->(a) do
    ->(b) do
      ->(c) do
        ->(d) { block.call(a, b, c, d) }
      end
    end
  end
end

add4 = curry4 { |a, b, c, d| a + b + c + d }
puts "add4.call(1).call(2).call(3).call(4): #{add4.call(1).call(2).call(3).call(4)}"

# Partial application
puts "\n--- Partial Application ---"
def add(a, b)
  a + b
end

add5 = ->(b) { add(5, b) }
puts "add5.call(3): #{add5.call(3)}"

def multiply(a, b, c)
  a * b * c
end

multiply_by_2 = ->(b, c) { multiply(2, b, c) }
puts "multiply_by_2.call(3,4): #{multiply_by_2.call(3, 4)}"

# Function composition
puts "\n--- Function Composition ---"
compose = ->(f, g) { ->(x) { f.call(g.call(x)) } }
pipe = ->(*funcs) { ->(x) { funcs.reduce(x) { |acc, f| f.call(acc) } } }

double = ->(x) { x * 2 }
increment = ->(x) { x + 1 }
upcase = ->(s) { s.upcase }
reverse = ->(s) { s.reverse }

twice_increment = compose.call(increment, increment)
puts "twice_increment.call(5): #{twice_increment.call(5)}"

transform = pipe.call(upcase, reverse, ->(s) { "#{s}!" })
puts "transform.call('hello'): #{transform.call("hello")}"

# Curry with lambda
puts "\n--- Curry with Lambda ---"
add_lambda = ->(a, b) { a + b }
add_curried = curry2(&add_lambda)
puts "add_curried.call(5).call(3): #{add_curried.call(5).call(3)}"

# Practical use: event handlers
puts "\n--- Event Handlers ---"
def on(event, &callback)
  ->(*args) { callback.call(*args) }
end

click_handler = on(:click) { |x, y| puts "  Clicked at #{x}, #{y}" }
click_handler.call(100, 200)

# Validation pipeline
puts "\n--- Validation Pipeline ---"
def validate(field, rule, &block)
  ->(value) { block.call(value) }
end

email_validator = validate(:email, :format) { |v| v.include?("@") }
phone_validator = validate(:phone, :format) { |v| v.match?(/\d{3}-\d{3}-\d{4}/) }

puts "email_validator.call('user@example.com'): #{email_validator.call("user@example.com")}"
puts "phone_validator.call('123-456-7890'): #{phone_validator.call("123-456-7890")}"
puts "phone_validator.call('invalid'): #{phone_validator.call("invalid")}"

# Complex curry example
puts "\n--- Complex Curry ---"
# Build a function that creates a configured function
def make_handler(prefix)
  ->(event, &block) do
    ->(*args) { block.call("#{prefix}:#{event}", *args) }
  end
end

api_handler = make_handler("API")
save_handler = api_handler.call(:save) { |event, data| puts "  #{event}: #{data}" }
save_handler.call("user_data")

puts "\nSESSION25-OK"
