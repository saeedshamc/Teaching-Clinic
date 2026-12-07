# جلسه ۳۵ — مرور فاز ۲ و Capstone Demo
puts "=== مرور فاز ۲ ==="

# blocks
puts "\n--- Blocks ---"
def greet
  yield "Alice"
end
greet { |name| puts "  Hello, #{name}!" }

def each_with_block(array, &block)
  array.each(&block)
end
each_with_block([1, 2, 3]) { |x| puts "  #{x}" }

# enumerable
puts "\n--- Enumerable ---"
puts "map: #{[1, 2, 3].map { |x| x * 2 }.inspect}"
puts "select: #{[1, 2, 3, 4, 5].select(&:even?).inspect}"
puts "reject: #{[1, 2, 3, 4, 5].reject(&:even?).inspect}"
puts "reduce: #{[1, 2, 3, 4, 5].reduce(:+).inspect}"
puts "find: #{[1, 2, 3, 4, 5].find { |x| x > 3 }.inspect}"
puts "group_by: #{[1, 2, 3, 4, 5].group_by(&:even?).inspect}"

# procs and lambdas
puts "\n--- Procs and Lambdas ---"
proc1 = proc { |x| x * 2 }
puts "proc: #{proc1.call(5)}"

lambda1 = lambda { |x| x * 2 }
puts "lambda: #{lambda1.call(5)}"

add = ->(a, b) { a + b }
add5 = add.curry[5]
puts "curry: #{add5.call(3)}"

# closures
puts "\n--- Closures ---"
def counter
  count = 0
  -> { count += 1; count }
end

c = counter
puts "counter: #{c.call}"
puts "counter: #{c.call}"

def make_multiplier(factor)
  ->(x) { x * factor }
end

double = make_multiplier(2)
triple = make_multiplier(3)
puts "double: #{double.call(5)}"
puts "triple: #{triple.call(5)}"

# lazy enumerators
puts "\n--- Lazy Enumerators ---"
result = (1..Float::INFINITY).lazy
  .map { |x| x * 2 }
  .select { |x| x > 10 }
  .take(5)
  .to_a
puts "lazy: #{result.inspect}"

# fibers
puts "\n--- Fibers ---"
def generator
  Fiber.new do
    i = 0
    loop do
      Fiber.yield i
      i += 1
    end
  end
end

gen = generator
5.times { puts "  #{gen.resume}" }

fiber1 = Fiber.new do
  3.times do |i|
    puts "  Fiber1: #{i}"
    Fiber.yield
  end
end

fiber2 = Fiber.new do
  3.times do |i|
    puts "  Fiber2: #{i}"
    Fiber.yield
  end
end

puts "Interleaved:"
3.times do
  fiber1.resume
  fiber2.resume
end

# capstone: data processing pipeline
puts "\n--- Capstone: Data Pipeline ---"
class DataPipeline
  def initialize(data)
    @data = data
  end

  def transform(&block)
    @data = @data.map(&block)
    self
  end

  def filter(&block)
    @data = @data.select(&block)
    self
  end

  def lazy_transform(&block)
    @data = @data.lazy.map(&block)
    self
  end

  def take(n)
    @data = @data.take(n)
    self
  end

  def to_a
    @data.to_a
  end

  def group_by(&block)
    @data.group_by(&block)
  end

  def reduce(initial = nil, &block)
    initial ? @data.reduce(initial, &block) : @data.reduce(&block)
  end
end

data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
result = DataPipeline.new(data)
  .transform { |x| x * 2 }
  .filter { |x| x > 10 }
  .lazy_transform { |x| x + 1 }
  .take(5)
  .to_a
puts "Pipeline result: #{result.inspect}"

# complex pipeline
data = [
  {name: "Alice", age: 30, dept: "Eng"},
  {name: "Bob", age: 25, dept: "Sales"},
  {name: "Charlie", age: 35, dept: "Eng"},
  {name: "Diana", age: 28, dept: "HR"}
]

result = DataPipeline.new(data)
  .filter { |u| u[:age] > 25 }
  .transform { |u| {name: u[:name], dept: u[:dept]} }
  .to_a
puts "Filtered: #{result.inspect}"

grouped = DataPipeline.new(data).group_by { |u| u[:dept] }
puts "Grouped by dept: #{grouped.keys.inspect}"

stats = DataPipeline.new(data).reduce(0) { |sum, u| sum + u[:age] }
puts "Total age: #{stats}"

puts "\nSESSION35-OK"
