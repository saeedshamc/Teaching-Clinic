# جلسه ۱۲ — Methods Demo
puts "=== Methods Demo ==="

# Basic methods
puts "\n--- Basic Methods ---"
def greet
  puts "Hello"
end
greet

def greet_name(name)
  puts "Hello, #{name}"
end
greet_name("Alice")

def greet_default(name, greeting = "Hello")
  puts "#{greeting}, #{name}"
end
greet_default("Bob")
greet_default("Charlie", "Hi")

# Splat
puts "\n--- Splat ---"
def sum(*numbers)
  numbers.sum
end
puts "sum(1,2,3): #{sum(1, 2, 3)}"
puts "sum(1,2,3,4,5): #{sum(1, 2, 3, 4, 5)}"

# Keyword arguments
puts "\n--- Keyword Arguments ---"
def greet_kwargs(name:, age: 0)
  puts "#{name}, #{age}"
end
greet_kwargs(name: "Alice", age: 30)
greet_kwargs(name: "Bob", age: 25)

def create_user(name:, email:, **options)
  user = { name: name, email: email }
  user.merge!(options)
end
puts "create_user: #{create_user(name: "Charlie", email: "c@example.com", city: "Tehran").inspect}"

# Return values
puts "\n--- Return Values ---"
def add(a, b)
  a + b
end
puts "add(2, 3): #{add(2, 3)}"

def min_max(arr)
  [arr.min, arr.max]
end
min, max = min_max([1, 5, 3])
puts "min: #{min}, max: #{max}"

# Blocks and yield
puts "\n--- Blocks and yield ---"
def each_item
  yield 1
  yield 2
  yield 3
end
each_item { |x| print "#{x} " }
puts ""

def process
  result = yield(5)
  puts "Result: #{result}"
end
process { |x| x * 2 }

def maybe_yield
  if block_given?
    yield
  else
    puts "No block given"
  end
end
maybe_yield { puts "Hello from block" }
maybe_yield

# Method visibility
puts "\n--- Method Visibility ---"
class User
  def public_method
    "I am public"
  end

  protected
  def protected_method
    "I am protected"
  end

  private
  def private_method
    "I am private"
  end
end

user = User.new
puts "public: #{user.public_method}"
puts "private via send: #{user.send(:private_method)}"

# method_missing
puts "\n--- method_missing ---"
class Dynamic
  def method_missing(method_name, *args)
    puts "Called #{method_name} with #{args.inspect}"
  end

  def respond_to_missing?(method_name, include_private = false)
    true
  end
end

d = Dynamic.new
d.anything
d.foo(1, 2)
puts "responds to anything?: #{d.respond_to?(:anything)}"

# Memoization
puts "\n--- Memoization ---"
class Calculator
  def initialize
    @cache = {}
    @call_count = 0
  end

  def expensive(n)
    @cache[n] ||= begin
      @call_count += 1
      puts "Computing #{n}..."
      sleep(0.1)  # simulate expensive operation
      n * n
    end
  end

  def call_count
    @call_count
  end
end

calc = Calculator.new
puts "expensive(5): #{calc.expensive(5)}"
puts "expensive(5) again: #{calc.expensive(5)}"
puts "expensive(6): #{calc.expensive(6)}"
puts "Call count: #{calc.call_count}"

puts "\nSESSION12-OK"
