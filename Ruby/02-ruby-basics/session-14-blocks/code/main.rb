# جلسه ۱۴ — Blocks Demo
puts "=== Blocks Demo ==="

# Block syntax
puts "\n--- Block Syntax ---"
[1, 2, 3].each { |x| puts "Brace: #{x}" }

[1, 2, 3].each do |x|
  puts "Do-end: #{x}"
end

# Multiple parameters
puts "\n--- Multiple Parameters ---"
{ a: 1, b: 2 }.each { |k, v| puts "#{k}: #{v}" }

# Destructuring
puts "\n--- Destructuring ---"
[[1, 2], [3, 4]].each { |a, b| puts "#{a} + #{b} = #{a + b}" }

[[1, [2, 3]], [4, [5, 6]]].each do |a, (b, c)|
  puts "#{a}, #{b}, #{c}"
end

# yield vs &block
puts "\n--- yield vs &block ---"
def with_yield
  yield 1
  yield 2
end
with_yield { |x| puts "yield: #{x}" }

def with_block(&block)
  block.call(3)
  block.call(4)
end
with_block { |x| puts "block: #{x}" }

def flexible
  if block_given?
    yield
  else
    puts "No block"
  end
end
flexible { puts "Has block" }
flexible

# Custom iterator
puts "\n--- Custom Iterator ---"
class Deck
  def initialize
    @cards = ["A", "K", "Q", "J", "10"]
  end

  def each
    @cards.each { |card| yield card }
  end
end

deck = Deck.new
deck.each { |card| puts "Card: #{card}" }

# Resource management
puts "\n--- Resource Management ---"
def with_temp_file
  file = File.open("temp.txt", "w")
  yield file
ensure
  file.close
  File.delete("temp.txt") if File.exist?("temp.txt")
end

with_temp_file do |f|
  f.puts "Hello from block"
end
puts "File written and closed"

# Transaction pattern
puts "\n--- Transaction ---"
def transaction(&block)
  begin
    yield
    puts "Committed"
  rescue => e
    puts "Rolled back: #{e.message}"
  end
end

transaction do
  puts "  Doing work..."
end

transaction do
  puts "  Doing work..."
  raise "Something failed" if rand > 0.5
end

# Benchmark
puts "\n--- Benchmark ---"
def benchmark(label)
  start = Time.now
  result = yield
  duration = (Time.now - start) * 1000
  puts "#{label}: #{duration.round(2)}ms"
  result
end

benchmark("Sleep 0.1") { sleep(0.1) }
benchmark("Array sum") { (1..1000).sum }

# Block return behavior
puts "\n--- Block Return ---"
def test_method
  result = yield
  puts "Result from block: #{result}"
  "method return"
end

puts "Method returns: #{test_method { "block return" }}"

# Custom Enumerable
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

range = MyRange.new(1, 5)
puts "Map: #{range.map { |x| x * 2 }.inspect}"
puts "Select even: #{range.select(&:even?).inspect}"
puts "Sum: #{range.sum}"

puts "\nSESSION14-OK"
