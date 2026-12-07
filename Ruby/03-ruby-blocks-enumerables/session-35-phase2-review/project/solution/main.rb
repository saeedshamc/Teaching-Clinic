# پروژهٔ جلسه ۳۵ — Data Processing Framework Solution
puts "=== Data Processing Framework ==="

# Data processing framework
class DataProcessor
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

  def reject(&block)
    @data = @data.reject(&block)
    self
  end

  def reduce(initial = nil, &block)
    initial ? @data.reduce(initial, &block) : @data.reduce(&block)
  end

  def group_by(&block)
    @data.group_by(&block)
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
end

# Test data
users = [
  {name: "Alice", age: 30, dept: "Eng", salary: 100000},
  {name: "Bob", age: 25, dept: "Sales", salary: 80000},
  {name: "Charlie", age: 35, dept: "Eng", salary: 120000},
  {name: "Diana", age: 28, dept: "HR", salary: 90000},
  {name: "Eve", age: 32, dept: "Eng", salary: 110000}
]

puts "Data processing framework:"

# Transform and filter
result = DataProcessor.new(users)
  .filter { |u| u[:age] > 25 }
  .transform { |u| {name: u[:name], dept: u[:dept]} }
  .to_a
puts "\nFiltered users: #{result.inspect}"

# Group by department
grouped = DataProcessor.new(users).group_by { |u| u[:dept] }
puts "\nGrouped by dept:"
grouped.each do |dept, members|
  puts "  #{dept}: #{members.map { |u| u[:name] }.join(", ")}"
end

# Reduce for statistics
stats = DataProcessor.new(users).reduce({count: 0, total_age: 0, total_salary: 0}) do |acc, u|
  acc[:count] += 1
  acc[:total_age] += u[:age]
  acc[:total_salary] += u[:salary]
  acc
end
puts "\nStats: #{stats.inspect}"
puts "Average age: #{stats[:total_age].to_f / stats[:count]}"
puts "Average salary: #{stats[:total_salary].to_f / stats[:count]}"

# Lazy processing
puts "\nLazy processing:"
result = (1..Float::INFINITY).lazy
  .map { |x| x * 2 }
  .select { |x| x > 10 }
  .take(10)
  .to_a
puts "  #{result.inspect}"

# Fiber-based generator
puts "\nFiber generator:"
def fibonacci_generator
  Fiber.new do
    a, b = 0, 1
    loop do
      Fiber.yield a
      a, b = b, a + b
    end
  end
end

fib = fibonacci_generator
puts "  #{10.times.map { fib.resume }.inspect}"

puts "\nPROJECT-COMPLETE"
