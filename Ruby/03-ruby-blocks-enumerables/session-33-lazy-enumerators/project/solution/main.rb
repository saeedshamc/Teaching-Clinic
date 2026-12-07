# پروژهٔ جلسه ۳۳ — Lazy Stream Processor Solution
puts "=== Lazy Stream Processor ==="

# Lazy stream processor
class LazyStreamProcessor
  def self.process(data, &block)
    data.lazy.each(&block)
  end

  def self.transform(data, &block)
    data.lazy.map(&block)
  end

  def self.filter(data, &block)
    data.lazy.select(&block)
  end

  def self.take_while(data, &block)
    data.lazy.take_while(&block)
  end

  def self.process_file(filename, &block)
    File.foreach(filename).lazy.each(&block)
  end
end

# Test data
puts "Lazy stream processing:"
result = (1..Float::INFINITY).lazy
  .map { |x| x * 2 }
  .select { |x| x > 10 }
  .take(10)
  .to_a
puts "  #{result.inspect}"

puts "\nLazy transformation:"
result = (1..Float::INFINITY).lazy
  .select(&:even?)
  .map { |x| x * x }
  .take(5)
  .to_a
puts "  #{result.inspect}"

puts "\nLazy file processing:"
File.write("test_data.txt", (1..20).map { |i| "data #{i}" }.join("\n"))

LazyStreamProcessor.process_file("test_data.txt") do |line|
  puts "  #{line.strip}"
end

File.delete("test_data.txt")

# Infinite sequences
puts "\nInfinite sequences:"
# Fibonacci
fibonacci = Enumerator.new do |yielder|
  a, b = 0, 1
  loop do
    yielder << a
    a, b = b, a + b
  end
end
puts "  Fibonacci: #{fibonacci.lazy.take(10).to_a.inspect}"

# Primes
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
puts "  Primes: #{primes.lazy.take(10).to_a.inspect}"

# Performance comparison
puts "\nPerformance:"
require 'benchmark'

puts "  eager: #{Benchmark.measure { (1..1_000_000).to_a.map { |x| x * 2 }.take(5) }.real.round(4)}s"
puts "  lazy: #{Benchmark.measure { (1..1_000_000).lazy.map { |x| x * 2 }.take(5).to_a }.real.round(4)}s"

puts "\nPROJECT-COMPLETE"
