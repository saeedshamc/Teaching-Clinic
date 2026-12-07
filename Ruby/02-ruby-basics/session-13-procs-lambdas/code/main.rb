# جلسه ۱۳ — Procs و Lambdas Demo
puts "=== Procs و Lambdas Demo ==="

# Proc vs Lambda
puts "\n--- Proc vs Lambda ---"
proc_obj = proc { |x, y = 0| x + y }
puts "Proc call(1): #{proc_obj.call(1)}"  # y defaults to 0
puts "Proc call(1,2): #{proc_obj.call(1, 2)}"
puts "Proc call(1,2,3): #{proc_obj.call(1, 2, 3)}"  # extra ignored

lambda_obj = ->(x, y) { x + y }
puts "Lambda call(1,2): #{lambda_obj.call(1, 2)}"
begin
  lambda_obj.call(1)
rescue ArgumentError => e
  puts "Lambda call(1): ArgumentError"
end

# Closures
puts "\n--- Closures ---"
def counter
  count = 0
  -> { count += 1 }
end

c = counter
puts "Counter: #{c.call}, #{c.call}, #{c.call}"

def with_timing
  start = Time.now
  -> { Time.now - start }
end

elapsed = with_timing
sleep(0.1)
puts "Elapsed: #{elapsed.call.round(3)}s"

# Callbacks
puts "\n--- Callbacks ---"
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

# Memoization with proc
puts "\n--- Memoization ---"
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

puts "expensive(5): #{expensive.call(5)}"
puts "expensive(5) again: #{expensive.call(5)}"
puts "expensive(6): #{expensive.call(6)}"

# Method objects
puts "\n--- Method Objects ---"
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
adult_check = user.method(:adult?)
puts "adult_check.call: #{adult_check.call}"

users = [user, User.new("Bob", 15)]
puts "Adults: #{users.select(&:adult?).map(&:name).inspect}"

# Partial application
puts "\n--- Partial Application ---"
def add(a, b)
  a + b
end

add_five = ->(b) { add(5, b) }
puts "add_five(3): #{add_five.call(3)}"

# Proc.new vs proc vs lambda
puts "\n--- Proc Types ---"
proc1 = proc { |x| x * 2 }
lambda1 = ->(x) { x * 2 }
puts "proc: #{proc1.call(5)}"
puts "lambda: #{lambda1.call(5)}"

puts "\nSESSION13-OK"
