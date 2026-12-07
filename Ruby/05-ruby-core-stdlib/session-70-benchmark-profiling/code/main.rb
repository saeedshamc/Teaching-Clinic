# جلسه ۷۰ — Benchmark و profiling Demo
require 'benchmark'
require 'benchmark/ips'
require 'objspace'

puts "=== Benchmark و profiling ==="

# benchmark/ips
puts "\n--- benchmark/ips ---"
def slow_sum(numbers)
  numbers.reduce(0) { |sum, n| sum + n }
end

def fast_sum(numbers)
  numbers.sum
end

numbers = (1..1000).to_a

puts "Comparing sum implementations:"
Benchmark.ips do |x|
  x.report("reduce") { slow_sum(numbers) }
  x.report("sum") { fast_sum(numbers) }
  x.compare!
end

# Benchmark.measure
puts "\n--- Benchmark.measure ---"
result = Benchmark.measure do
  sleep 0.05
end

puts "real: #{result.real.round(4)}s"
puts "utime: #{result.utime.round(4)}s"
puts "stime: #{result.stime.round(4)}s"
puts "total: #{result.total.round(4)}s"

# Benchmark.realtime
puts "\n--- Benchmark.realtime ---"
time = Benchmark.realtime do
  sleep 0.05
end
puts "Took #{time.round(4)} seconds"

# Benchmark.bmbm
puts "\n--- Benchmark.bmbm ---"
def method1
  sleep 0.02
end

def method2
  sleep 0.01
end

Benchmark.bmbm(5) do |x|
  x.report("method1") { method1 }
  x.report("method2") { method2 }
end

# Memory profiling
puts "\n--- Memory Profiling ---"
def memory_usage(obj)
  ObjectSpace.memsize_of(obj)
end

str = "hello" * 1000
puts "String size: #{memory_usage(str)} bytes"

array = [1, 2, 3] * 1000
puts "Array size: #{memory_usage(array)} bytes"

hash = (1..1000).map { |i| [i, i * 2] }.to_h
puts "Hash size: #{memory_usage(hash)} bytes"

# GC.stat
puts "\n--- GC.stat ---"
puts "count: #{GC.stat[:count]}"
puts "heap_allocated_pages: #{GC.stat[:heap_allocated_pages]}"
puts "heap_live_slots: #{GC.stat[:heap_live_slots]}"
puts "heap_free_slots: #{GC.stat[:heap_free_slots]}"

# ObjectSpace.count_objects
puts "\n--- ObjectSpace.count_objects ---"
counts = ObjectSpace.count_objects
puts "TOTAL: #{counts[:TOTAL]}"
puts "FREE: #{counts[:FREE]}"
puts "T_OBJECT: #{counts[:T_OBJECT]}"
puts "T_CLASS: #{counts[:T_CLASS]}"
puts "T_STRING: #{counts[:T_STRING]}"
puts "T_ARRAY: #{counts[:T_ARRAY]}"
puts "T_HASH: #{counts[:T_HASH]}"

# ObjectSpace.each_object
puts "\n--- ObjectSpace.each_object ---"
object_counts = Hash.new(0)
ObjectSpace.each_object do |obj|
  object_counts[obj.class] += 1
end

puts "Top object types:"
object_counts.sort_by { |_, count| -count }.first(10).each do |klass, count|
  puts "  #{klass}: #{count}"
end

# GC و Memory Management
puts "\n--- GC و Memory Management ---"
def heap_live_slots
  GC.stat[:heap_live_slots]
end

puts "Before allocation: #{heap_live_slots}"

arrays = []
1000.times { arrays << [1, 2, 3] }

puts "After allocation: #{heap_live_slots}"

GC.start
puts "After GC: #{heap_live_slots}"

# ObjectSpace.define_finalizer
puts "\n--- Finalizer ---"
class Resource
  def initialize(name)
    @name = name
    puts "Created: #{@name}"
    ObjectSpace.define_finalizer(self, self.class.finalizer(@name))
  end

  def self.finalizer(name)
    proc { puts "Finalized: #{name}" }
  end
end

resource = Resource.new("test")
resource = nil
GC.start
sleep 0.1

# Profiling
puts "\n--- Profiling ---"
def time_method(name)
  start = Time.now
  yield
  elapsed = Time.now - start
  puts "#{name}: #{elapsed.round(4)}s"
end

time_method("sleep 0.05") { sleep 0.05 }
time_method("array sum") { (1..1000).to_a.sum }
time_method("string concat") { "a" * 100000 }
time_method("hash creation") { (1..1000).map { |i| [i, i * 2] }.to_h }

# Performance Optimization Tips
puts "\n--- Performance Optimization Tips ---"

# 1. Appropriate data structures
puts "Data structures:"
array = [1, 2, 3]  # ordered
hash = { a: 1 }    # lookup
set = Set.new([1, 2, 3])  # uniqueness
puts "  Array for ordered, Hash for lookup, Set for uniqueness"

# 2. Avoid unnecessary object creation
puts "\nObject creation:"
numbers = Array.new(1000) { |i| i }
puts "  Pre-allocate arrays when possible"

# 3. Use symbols for keys
puts "\nSymbols:"
hash = { key: 1 }  # symbol key
puts "  Use symbols for hash keys"

# 4. Use each instead of for
puts "\nIteration:"
(1..5).each { |i| print "#{i} " }
puts "\n  Use each, not for"

# 5. Lazy enumerators
puts "\nLazy enumerators:"
lazy_numbers = (1..Float::INFINITY).lazy.select { |n| n.even? }.first(5)
puts "  #{lazy_numbers.inspect}"

# 6. tap for method chaining
class User
  attr_accessor :name, :email, :age
end

def create_user
  User.new.tap do |u|
    u.name = "John"
    u.email = "john@example.com"
    u.age = 30
  end
end

puts "\ntap: #{create_user.name}"

# 7. Memoization
puts "\nMemoization:"
class Calculator
  def initialize
    @cache = {}
  end

  def expensive(n)
    @cache[n] ||= n * n * n
  end
end

calc = Calculator.new
puts "  First call: #{calc.expensive(5)}"
puts "  Second call: #{calc.expensive(5)} (cached)"

# 8. Freeze immutable objects
puts "\nFreeze:"
CONFIG = { host: "localhost", port: 3000 }.freeze
puts "  Frozen config: #{CONFIG.frozen?}"

puts "\nSESSION70-OK"
