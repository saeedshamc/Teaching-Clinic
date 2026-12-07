# پروژهٔ جلسه ۹ — Range Processor Solution
puts "=== Range Processor ==="

# Range processor class
class RangeProcessor
  def initialize(range)
    @range = range
  end

  def sum
    @range.sum
  end

  def product
    @range.inject(:*)
  end

  def even_count
    @range.count(&:even?)
  end

  def map_squared
    @range.map { |x| x * x }
  end
end

# Test ranges
puts "Range (1..5):"
r1 = RangeProcessor.new(1..5)
puts "  Sum: #{r1.sum}"
puts "  Product: #{r1.product}"
puts "  Even count: #{r1.even_count}"
puts "  Squared: #{r1.map_squared.inspect}"

puts "\nRange (1...10).step(2):"
r2 = RangeProcessor.new((1...10).step(2))
puts "  Sum: #{r2.sum}"
puts "  Product: #{r2.product}"
puts "  Even count: #{r2.even_count}"
puts "  Squared: #{r2.map_squared.inspect}"

# Grade function
def grade(score)
  case score
  when 90..100 then "A"
  when 80...90 then "B"
  when 70...80 then "C"
  when 60...70 then "D"
  else "F"
  end
end

puts "\nGrades:"
[95, 85, 75, 65, 55].each do |score|
  puts "  #{score}: #{grade(score)}"
end

# String ranges
puts "\nString ranges:"
puts "  ('a'..'e'): #{('a'..'e').to_a.inspect}"
puts "  ('A'..'Z').first(5): #{('A'..'Z').first(5).inspect}"

# Float ranges
puts "\nFloat ranges:"
puts "  (0.0..1.0).step(0.25): #{(0.0..1.0).step(0.25).to_a.inspect}"

# Endless range
puts "\nEndless range:"
puts "  (5..).first(5): #{(5..).first(5).inspect}"
puts "  (10..).lazy.map { |x| x * x }.first(5): #{(10..).lazy.map { |x| x * x }.first(5).inspect}"

# Array slicing with ranges
arr = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
puts "\nArray slicing:"
puts "  arr[2..5]: #{arr[2..5].inspect}"
puts "  arr[2...5]: #{arr[2...5].inspect}"
puts "  arr[-3..-1]: #{arr[-3..-1].inspect}"

puts "\nPROJECT-COMPLETE"
