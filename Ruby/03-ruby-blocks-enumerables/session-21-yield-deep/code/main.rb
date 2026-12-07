# جلسه ۲۱ — yield عمیق Demo
puts "=== yield عمیق ==="

# Basic yield
puts "\n--- Basic yield ---"
def greet
  yield
end
greet { puts "Hello from block" }

# yield with parameters
puts "\n--- yield with parameters ---"
def process_items
  yield 1
  yield 2
  yield 3
end
process_items { |x| puts "Item: #{x}" }

# yield with return value
puts "\n--- yield with return ---"
def calculate
  result = yield(5)
  puts "Block returned: #{result}"
  result * 2
end
final = calculate { |x| x + 10 }
puts "Final: #{final}"

# Multiple yields
puts "\n--- Multiple yields ---"
def each_number
  yield 1
  yield 2
  yield 3
  yield 4
  yield 5
end
each_number { |n| print "#{n} " }
puts ""

# countdown
puts "\n--- countdown ---"
def countdown
  5.downto(1) { |i| yield i }
end
countdown { |i| print "#{i}..." }
puts ""

# block_given?
puts "\n--- block_given? ---"
def maybe_yield
  if block_given?
    yield
  else
    puts "No block given"
  end
end
maybe_yield { puts "Has block" }
maybe_yield

# &block parameter
puts "\n--- &block ---"
def with_block(&block)
  block.call(1)
  block.call(2)
end
with_block { |x| puts "Block: #{x}" }

# pass block
def pass_block(&block)
  another_method(&block)
end
def another_method
  yield "Hello from another method"
end
pass_block { |msg| puts msg }

# Custom iterator
puts "\n--- Custom Iterator ---"
class NumberSequence
  def initialize(start, finish)
    @start = start
    @finish = finish
  end

  def each
    current = @start
    while current <= @finish
      yield current
      current += 1
    end
  end
end

seq = NumberSequence.new(1, 5)
seq.each { |n| print "#{n} " }
puts ""

# Custom enumerable
puts "\n--- Custom Enumerable ---"
class Range2
  include Enumerable

  def initialize(start, finish)
    @start = start
    @finish = finish
  end

  def each
    current = @start
    while current <= @finish
      yield current
      current += 1
    end
  end
end

range = Range2.new(1, 10)
puts "Map: #{range.map { |x| x * 2 }.inspect}"
puts "Select even: #{range.select(&:even?).inspect}"
puts "Sum: #{range.sum}"
puts "Count: #{range.count}"
puts "First 3: #{range.first(3).inspect}"

# Fibonacci
puts "\n--- Fibonacci ---"
class Fibonacci
  include Enumerable

  def initialize(limit)
    @limit = limit
  end

  def each
    a, b = 0, 1
    @limit.times do
      yield a
      a, b = b, a + b
    end
  end
end

fib = Fibonacci.new(10)
puts "Fibonacci: #{fib.to_a.inspect}"
puts "Sum: #{fib.sum}"
puts "Select even: #{fib.select(&:even?).inspect}"

# Iterator with filtering
puts "\n--- Filtered Iterator ---"
class EvenNumbers
  include Enumerable

  def initialize(limit)
    @limit = limit
  end

  def each
    (1..@limit).each do |i|
      yield i if i.even?
    end
  end
end

evens = EvenNumbers.new(20)
puts "Even numbers: #{evens.to_a.inspect}"
puts "Count: #{evens.count}"

# External iterator
puts "\n--- External Iterator ---"
class Iterator
  def initialize(collection)
    @collection = collection
    @index = 0
  end

  def next
    return nil if @index >= @collection.size
    item = @collection[@index]
    @index += 1
    item
  end

  def peek
    @collection[@index]
  end

  def rewind
    @index = 0
  end

  def has_next?
    @index < @collection.size
  end
end

iter = Iterator.new([1, 2, 3, 4, 5])
while iter.has_next?
  print "#{iter.next} "
end
puts ""

puts "\nSESSION21-OK"
