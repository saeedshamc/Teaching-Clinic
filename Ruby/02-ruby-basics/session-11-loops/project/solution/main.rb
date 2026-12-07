# پروژهٔ جلسه ۱۱ — Loop Processor Solution
puts "=== Loop Processor ==="

# Sum calculator
class SumCalculator
  def self.sum_range(range)
    range.inject(:+)
  end

  def self.sum_array(arr)
    arr.inject(:+)
  end

  def self.sum_with_block(range)
    range.inject(0) { |sum, x| sum + x }
  end
end

puts "Sum (1..10): #{SumCalculator.sum_range(1..10)}"
puts "Sum array: #{SumCalculator.sum_array([1, 2, 3, 4, 5])}"
puts "Sum with block: #{SumCalculator.sum_with_block(1..10)}"

# Loop control demo
puts "\nLoop control:"
puts "Break at 5:"
(1..10).each do |i|
  break if i > 5
  print "#{i} "
end
puts ""

puts "Next (skip even):"
(1..10).each do |i|
  next if i.even?
  print "#{i} "
end
puts ""

# Accumulator patterns
puts "\nAccumulators:"
sum = 0
(1..100).each { |i| sum += i }
puts "Sum (1..100): #{sum}"

product = 1
(1..5).each { |i| product *= i }
puts "Product (1..5): #{product}"

# Custom enumerable
puts "\nCustom enumerable:"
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
puts "Fibonacci (10): #{fib.to_a.inspect}"
puts "Fibonacci sum: #{fib.sum}"
puts "Fibonacci select even: #{fib.select(&:even?).inspect}"

# Performance: lazy vs eager
puts "\nPerformance:"
large_range = (1..1_000_000)
eager = large_range.first(5).map { |x| x * 2 }
lazy = large_range.lazy.map { |x| x * 2 }.first(5)
puts "Eager first 5: #{eager.inspect}"
puts "Lazy first 5: #{lazy.inspect}"

puts "\nPROJECT-COMPLETE"
