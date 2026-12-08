# جلسه ۹۳ — کد دمو: Performance
puts "=== Performance Demo ==="

require 'benchmark'
require 'benchmark/ips'

# ۱. String concat — کند vs سریع
puts "\n--- String concatenation ---"
array = Array.new(10_000) { "item" }

slow = Benchmark.measure do
  result = ""
  array.each { |s| result += s }
end

fast = Benchmark.measure do
  result = array.join
end

puts "Slow (+=): #{slow.real.round(4)}s"
puts "Fast (join): #{fast.real.round(4)}s"

# ۲. Benchmark-ips — string building
puts "\n--- String building methods ---"
Benchmark.ips do |x|
  x.report("interpolation") { "#{1 + 1}" }
  x.report("to_s") { (1 + 1).to_s }
  x.report("format") { format("%d", 1 + 1) }
  x.compare!
end

# ۳. Memoization — Fibonacci
puts "\n--- Fibonacci memoization ---"
class FibNoCache
  def fib(n)
    return n if n <= 1
    fib(n - 1) + fib(n - 2)
  end
end

class FibCached
  def initialize
    @cache = {}
  end

  def fib(n)
    @cache[n] ||= n <= 1 ? n : fib(n - 1) + fib(n - 2)
  end
end

no_cache = FibNoCache.new
cached = FibCached.new

time_no_cache = Benchmark.measure { no_cache.fib(30) }.real
time_cached = Benchmark.measure { cached.fib(30) }.real

puts "No cache fib(30): #{time_no_cache.round(4)}s"
puts "Cached fib(30): #{time_cached.round(6)}s"
puts "Speedup: #{(time_no_cache / time_cached).round(0)}x"

# ۴. each_with_object vs map+select+reduce
puts "\n--- Enumerable chaining ---"
data = (1..100_000).to_a

slow_chain = Benchmark.measure do
  data.map { |x| x * 2 }
      .select { |x| x > 100 }
      .reduce(:+)
end

fast_single = Benchmark.measure do
  data.each_with_object([]) do |x, acc|
    doubled = x * 2
    acc << doubled if doubled > 100
  end.sum
end

puts "Chain (map+select+reduce): #{slow_chain.real.round(4)}s"
puts "Single pass: #{fast_single.real.round(4)}s"

# ۵. Frozen string literal
puts "\n--- Frozen strings ---"
frozen = "hello".freeze
begin
  frozen << " world"
rescue FrozenError => e
  puts "FrozenError: #{e.message}"
end

# ۶. Symbol vs String hash keys
puts "\n--- Symbol vs String keys ---"
symbol_hash = {}
string_hash = {}
100_000.times do |i|
  symbol_hash[:key] = i
  string_hash["key"] = i
end

sym_time = Benchmark.measure do
  100_000.times { symbol_hash[:key] }
end
str_time = Benchmark.measure do
  100_000.times { string_hash["key"] }
end

puts "Symbol lookup: #{sym_time.real.round(6)}s"
puts "String lookup: #{str_time.real.round(6)}s"

# ۷. Lazy evaluation
puts "\n--- Lazy enumerator ---"
result = (1..Float::INFINITY).lazy
  .map { |x| x * x }
  .select { |x| x > 100 }
  .first(5)
puts "First 5 squares > 100: #{result.inspect}"

# ۸. Object allocation
puts "\n--- Object allocation ---"
GC.start
before = GC.stat(:total_allocated_objects)
100_000.times { { a: 1, b: 2 } }
after = GC.stat(:total_allocated_objects)
puts "Objects allocated: #{after - before}"

puts "\nSESSION93-OK"
