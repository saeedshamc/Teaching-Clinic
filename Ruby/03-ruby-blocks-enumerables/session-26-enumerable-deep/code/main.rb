# جلسه ۲۶ — Enumerable Deep Demo
puts "=== Enumerable Deep ==="

# Custom enumerable
puts "\n--- Custom Enumerable ---"
class MyRange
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

range = MyRange.new(1, 10)
puts "Map: #{range.map { |x| x * 2 }.inspect}"
puts "Select even: #{range.select(&:even?).inspect}"
puts "Sum: #{range.sum}"
puts "Count: #{range.count}"
puts "First 3: #{range.first(3).inspect}"

# Transformation methods
puts "\n--- Transformation ---"
puts "flat_map: #{range.flat_map { |x| [x, x * 2] }.first(6).inspect}"
puts "zip: #{range.zip(['a', 'b', 'c']).first(3).inspect}"
puts "each_cons(2): #{range.each_cons(2).first(3).inspect}"
puts "each_slice(3): #{range.each_slice(3).first(3).inspect}"

# Filtering methods
puts "\n--- Filtering ---"
puts "filter_map: #{range.filter_map { |x| x * 2 if x.even? }.inspect}"
mixed = [1, "two", 3, "four", 5]
puts "grep(Integer): #{mixed.grep(Integer).inspect}"
puts "grep_v(Integer): #{mixed.grep_v(Integer).inspect}"

# Searching methods
puts "\n--- Searching ---"
puts "find (>5): #{range.find { |x| x > 5 }}"
puts "find_index (>5): #{range.find_index { |x| x > 5 }}"
puts "count even: #{range.count(&:even?)}"
puts "any? (>5): #{range.any? { |x| x > 5 }}"
puts "all? (>0): #{range.all? { |x| x > 0 }}"
puts "none? (<0): #{range.none? { |x| x < 0 }}"
puts "include?(5): #{range.include?(5)}"

# Ordering methods
puts "\n--- Ordering ---"
puts "min: #{range.min}"
puts "max: #{range.max}"
puts "min_by abs: #{range.min_by { |x| x.abs }}"
puts "max_by abs: #{range.max_by { |x| x.abs }}"
puts "minmax: #{range.minmax.inspect}"
puts "sort_by -x: #{range.sort_by { |x| -x }.inspect}"
puts "take(3): #{range.take(3).inspect}"
puts "drop(3): #{range.drop(3).inspect}"
puts "take_while (<5): #{range.take_while { |x| x < 5 }.inspect}"
puts "drop_while (<5): #{range.drop_while { |x| x < 5 }.inspect}"

# Grouping methods
puts "\n--- Grouping ---"
puts "group_by even: #{range.group_by(&:even?).inspect}"
evens, odds = range.partition(&:even?)
puts "partition even: evens=#{evens.inspect}, odds=#{odds.inspect}"
puts "tally: #{[1, 2, 2, 3, 3, 3].tally.inspect}"
puts "uniq: #{[1, 2, 2, 3, 3].uniq.inspect}"
puts "compact: #{[1, nil, 2, nil, 3].compact.inspect}"

# Reduction methods
puts "\n--- Reduction ---"
puts "inject(:+): #{range.inject(:+)}"
puts "inject(0) { |sum, x| sum + x }: #{range.inject(0) { |sum, x| sum + x }}"
puts "reduce(:*): #{range.reduce(:*)}"
puts "each_with_object: #{range.each_with_object([]) { |x, acc| acc << x * 2 }.inspect}"
puts "sum: #{range.sum}"
puts "sum(0) { |x| x * 2 }: #{range.sum(0) { |x| x * 2 }}"

# Iteration methods
puts "\n--- Iteration ---"
puts "each_with_index:"
range.each_with_index { |x, i| print "#{i}:#{x} " }
puts ""
puts "reverse_each:"
range.reverse_each { |x| print "#{x} " }
puts ""

# Enumerator
puts "\n--- Enumerator ---"
enum = range.map
puts "Enumerator: #{enum.inspect}"
puts "enum.next: #{enum.next}"
puts "enum.next: #{enum.next}"
puts "enum.peek: #{enum.peek}"

# Lazy enumerator
puts "\n--- Lazy Enumerator ---"
lazy_result = (1..Float::INFINITY).lazy.map { |x| x * 2 }.first(5)
puts "Lazy first 5: #{lazy_result.inspect}"

lazy_chain = (1..Float::INFINITY)
  .lazy
  .select(&:even?)
  .map { |x| x * x }
  .first(5)
puts "Lazy chain: #{lazy_chain.inspect}"

# Custom enumerator with yielder
puts "\n--- Custom Enumerator ---"
enum = Enumerator.new do |yielder|
  yielder << 1
  yielder << 2
  yielder << 3
end
puts "Enumerator to_a: #{enum.to_a.inspect}"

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

puts "\nSESSION26-OK"
