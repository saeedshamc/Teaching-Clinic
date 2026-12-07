# جلسه ۳۳ — Lazy Enumerators Demo
puts "=== Lazy Enumerators ==="

# eager vs lazy
puts "\n--- Eager vs Lazy ---"
# eager — computes immediately
puts "eager: #{[1, 2, 3, 4, 5].map { |x| x * 2 }.inspect}"

# lazy — computes gradually
puts "lazy: #{(1..Float::INFINITY).lazy.map { |x| x * 2 }.take(5).to_a.inspect}"

# without lazy, this never finishes
puts "(1..Float::INFINITY).map { |x| x * 2 }.take(5) would never finish"

# lazy sequences
puts "\n--- Lazy Sequences ---"
puts "lazy map: #{(1..Float::INFINITY).lazy.map { |x| x * 2 }.take(5).to_a.inspect}"
puts "lazy select: #{(1..Float::INFINITY).lazy.select(&:even?).take(5).to_a.inspect}"
puts "lazy reject: #{(1..Float::INFINITY).lazy.reject(&:even?).take(5).to_a.inspect}"
puts "lazy take: #{(1..Float::INFINITY).lazy.take(5).to_a.inspect}"
puts "lazy drop: #{(1..Float::INFINITY).lazy.drop(10).take(5).to_a.inspect}"

# lazy with chained operations
puts "\n--- Chained Operations ---"
result = (1..Float::INFINITY).lazy
  .select(&:even?)
  .map { |x| x * x }
  .select { |x| x > 100 }
  .take(5)
  .to_a
puts "chained: #{result.inspect}"

result = (1..Float::INFINITY).lazy
  .reject { |x| x % 3 == 0 }
  .select(&:even?)
  .take(5)
  .to_a
puts "reject+select: #{result.inspect}"

result = (1..Float::INFINITY).lazy
  .flat_map { |x| [x, x * 2] }
  .take(10)
  .to_a
puts "flat_map: #{result.inspect}"

result = (1..Float::INFINITY).lazy
  .map { |x| x * 2 }
  .each_with_index
  .take(5)
  .to_a
puts "each_with_index: #{result.inspect}"

# lazy with files
puts "\n--- Lazy File Processing ---"
File.write("test_large.txt", (1..100).map { |i| "line #{i} error #{i}" }.join("\n"))

puts "lazy file reading:"
File.foreach("test_large.txt").lazy
  .map { |line| line.strip }
  .select { |line| line.include?("error") }
  .take(5)
  .each { |line| puts "  #{line}" }

File.delete("test_large.txt")

# lazy performance
puts "\n--- Performance ---"
require 'benchmark'

puts "eager: #{Benchmark.measure { (1..1_000_000).to_a.map { |x| x * 2 }.take(5) }.real.round(4)}s"
puts "lazy: #{Benchmark.measure { (1..1_000_000).lazy.map { |x| x * 2 }.take(5).to_a }.real.round(4)}s"

# infinite fibonacci
puts "\n--- Infinite Fibonacci ---"
fibonacci = Enumerator.new do |yielder|
  a, b = 0, 1
  loop do
    yielder << a
    a, b = b, a + b
  end
end

puts "first 20 fibonacci: #{fibonacci.lazy.take(20).to_a.inspect}"

# prime numbers
puts "\n--- Prime Numbers ---"
def prime?(n)
  return false if n < 2
  (2..Math.sqrt(n)).none? { |i| n % i == 0 }
end

primes = Enumerator.new do |yielder|
  n = 2
  loop do
    yielder << n if prime?(n)
    n += 1
  end
end

puts "first 10 primes: #{primes.lazy.take(10).to_a.inspect}"

# stream processing demo
puts "\n--- Stream Processing ---"
def process_stream(data)
  data.lazy
    .map { |x| x * 2 }
    .select { |x| x > 10 }
    .take_while { |x| x < 100 }
    .each { |x| puts "  #{x}" }
end

puts "stream processing:"
process_stream(1..50)

puts "\nSESSION33-OK"
