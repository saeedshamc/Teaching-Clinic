# جلسه ۲۰ — Phase 1 Review Demo
puts "=== Phase 1 Review ==="

# Types review
puts "\n--- Types ---"
puts "Integer: #{42.class}"
puts "Float: #{3.14.class}"
puts "String: #{"hello".class}"
puts "Symbol: #{:hello.class}"
puts "Array: #{[1,2,3].class}"
puts "Hash: #{ {a: 1}.class }"
puts "Range: #{(1..5).class}"
puts "nil: #{nil.class}"
puts "true: #{true.class}"
puts "false: #{false.class}"

# Strings review
puts "\n--- Strings ---"
name = "Alice"
puts "Interpolation: Hello, #{name}!"
puts "Upcase: #{"hello".upcase}"
puts "Strip: #{"  hello  ".strip.inspect}"
puts "Split: #{"a,b,c".split(",").inspect}"
puts "Gsub: #{"hello".gsub("l", "L")}"
puts "Heredoc: #{<<~TEXT.strip}"
  Line 1
  Line 2
TEXT

# Arrays review
puts "\n--- Arrays ---"
arr = [3, 1, 4, 1, 5, 9, 2, 6]
puts "Original: #{arr.inspect}"
puts "Sorted: #{arr.sort.inspect}"
puts "Map: #{arr.map { |x| x * 2 }.inspect}"
puts "Select even: #{arr.select(&:even?).inspect}"
puts "Sum: #{arr.sum}"
puts "First 3: #{arr.first(3).inspect}"
puts "Last 3: #{arr.to_a.last(3).inspect}"

# Hashes review
puts "\n--- Hashes ---"
hash = { name: "Alice", age: 30, city: "Tehran" }
puts "Hash: #{hash.inspect}"
puts "Keys: #{hash.keys.inspect}"
puts "Values: #{hash.values.inspect}"
puts "Fetch: #{hash.fetch(:name)}"
puts "Merge: #{hash.merge({age: 31}).inspect}"
puts "Select: #{hash.select { |k, v| v.is_a?(Integer) }.inspect}"

# Ranges review
puts "\n--- Ranges ---"
puts "(1..5): #{(1..5).to_a.inspect}"
puts "(1...5): #{(1...5).to_a.inspect}"
puts "(5..).first(3): #{(5..).first(3).inspect}"
puts "step(2): #{(1..10).step(2).to_a.inspect}"

# Conditionals review
puts "\n--- Conditionals ---"
age = 25
status = age >= 18 ? "Adult" : "Minor"
puts "Ternary: #{status}"

case age
when 0..17 then puts "Child"
when 18..64 then puts "Adult"
else puts "Senior"
end

# Loops review
puts "\n--- Loops ---"
puts "times:"
3.times { |i| print "#{i} " }
puts "\nupto:"
1.upto(3) { |i| print "#{i} " }
puts "\neach:"
[1, 2, 3].each { |x| print "#{x} " }
puts "\ninject: #{(1..5).inject(:+)}"

# Methods review
puts "\n--- Methods ---"
def greet(name, greeting = "Hello")
  "#{greeting}, #{name}!"
end
puts "Method: #{greet("Alice")}"
puts "Method with arg: #{greet("Bob", "Hi")}"

def with_block
  yield 5
end
puts "Block: #{with_block { |x| x * 2 }}"

# Procs/Lambdas review
puts "\n--- Procs/Lambdas ---"
proc_obj = proc { |x| x * 2 }
lambda_obj = ->(x) { x * 2 }
puts "Proc: #{proc_obj.call(5)}"
puts "Lambda: #{lambda_obj.call(5)}"

# Enumerables review
puts "\n--- Enumerables ---"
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

range = MyRange.new(1, 5)
puts "Enumerable map: #{range.map { |x| x * 2 }.inspect}"
puts "Enumerable select: #{range.select(&:even?).inspect}"
puts "Enumerable sum: #{range.sum}"

# Exceptions review
puts "\n--- Exceptions ---"
begin
  1 / 0
rescue ZeroDivisionError => e
  puts "Caught: #{e.message}"
end

# Regex review
puts "\n--- Regex ---"
puts "Match: #{"hello".match?(/hello/)}"
puts "Scan: #{"a1b2c3".scan(/\d+/).inspect}"
puts "Gsub: #{"hello".gsub(/l/, "L")}"
puts "Capture: #{"2024-01-15".match(/(\d{4})-(\d{2})-(\d{2})/)[1]}"

# IO review
puts "\n--- IO ---"
File.write("review_test.txt", "Hello\nWorld\n")
puts "File read: #{File.read("review_test.txt").inspect}"
puts "File exists: #{File.exist?("review_test.txt")}"
File.delete("review_test.txt")

puts "\n=== Phase 1 Complete ==="
puts "SESSION20-OK"
