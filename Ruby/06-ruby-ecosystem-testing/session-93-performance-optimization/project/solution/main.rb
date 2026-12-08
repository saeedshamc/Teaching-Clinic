# پاسخ پروژه جلسه ۹۳ — Benchmark Suite
require 'benchmark'
require 'benchmark/ips'

puts "=== Ruby Performance Benchmark Suite ==="

# ۱. Sort benchmarks
puts "\n--- Sort benchmarks ---"
data = Array.new(100_000) { rand(1..1000) }

Benchmark.ips do |x|
  x.report("sort") { data.sort }
  x.report("sort_by abs") { data.sort_by { |n| n.abs } }
  x.report("min_by") { data.min_by { |n| n } }
  x.compare!
end

# ۲. String building
puts "\n--- String building ---"
parts = Array.new(10_000) { "item" }

Benchmark.ips do |x|
  x.report("+ concat") do
    result = ""
    parts.each { |p| result += p }
    result
  end
  x.report("<< shovel") do
    result = +""
    parts.each { |p| result << p }
    result
  end
  x.report("join") { parts.join }
  x.compare!
end

# ۳. Hash lookup
puts "\n--- Hash lookup ---"
symbol_hash = {}
string_hash = {}
1000.times { |i| symbol_hash[:"key#{i}"] = i; string_hash["key#{i}"] = i }

Benchmark.ips do |x|
  x.report("symbol keys") { symbol_hash[:key500] }
  x.report("string keys") { string_hash["key500"] }
  x.compare!
end

# ۴. Enumerable patterns
puts "\n--- Enumerable patterns ---"
numbers = (1..50_000).to_a

Benchmark.ips do |x|
  x.report("each+select+map") do
    numbers.each_with_object([]) do |n, acc|
      acc << n * 2 if n.even?
    end
  end
  x.report("map+select") do
    numbers.map { |n| n * 2 }.select { |n| n.even? }
  end
  x.report("lazy") do
    numbers.lazy.map { |n| n * 2 }.select { |n| n.even? }.first(100).to_a
  end
  x.compare!
end

# ۵. Fibonacci memoization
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

puts "No cache fib(30):"
Benchmark.measure { no_cache.fib(30) }.tap { |r| puts "  #{r.real.round(4)}s" }
puts "Cached fib(30):"
Benchmark.measure { cached.fib(30) }.tap { |r| puts "  #{r.real.round(6)}s" }

# ۶. Allocation benchmark
puts "\n--- Object allocation ---"
GC.start
before = GC.stat(:total_allocated_objects)
100_000.times { { key: "value", num: 42 } }
after = GC.stat(:total_allocated_objects)
puts "100k hashes allocated: #{after - before} objects"

puts "\nBENCHMARK SUITE COMPLETE"
