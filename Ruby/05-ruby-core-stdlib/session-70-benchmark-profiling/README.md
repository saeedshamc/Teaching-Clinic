# جلسه ۷۰ — Benchmark و profiling

## اهداف یادگیری
- benchmark/ips برای performance measurement
- Benchmark.measure و realtime
- Memory profiling
- GC.stat و ObjectSpace
- Performance optimization tips
- Profiling tools (ruby-prof)

## benchmark/ips

```ruby
require 'benchmark/ips'

# basic benchmark
Benchmark.ips do |x|
  x.report("sleep 0.1") { sleep 0.1 }
  x.report("sleep 0.01") { sleep 0.01 }
  x.report("sleep 0.001") { sleep 0.001 }
  x.compare!
end

# compare implementations
def slow_sum(numbers)
  numbers.reduce(0) { |sum, n| sum + n }
end

def fast_sum(numbers)
  numbers.sum
end

numbers = (1..1000).to_a

Benchmark.ips do |x|
  x.report("reduce") { slow_sum(numbers) }
  x.report("sum") { fast_sum(numbers) }
  x.compare!
end
```

## Benchmark.measure و realtime

```ruby
require 'benchmark'

# Benchmark.measure — returns Benchmark::Tms
result = Benchmark.measure do
  # code to measure
  sleep 0.1
end

puts result.real   # => real time in seconds
puts result.utime  # => user CPU time
puts result.stime  # => system CPU time
puts result.total  # => utime + stime

# Benchmark.realtime — returns seconds
time = Benchmark.realtime do
  sleep 0.1
end
puts "Took #{time} seconds"

# Benchmark.bmbm — for comparing implementations
def method1
  sleep 0.1
end

def method2
  sleep 0.01
end

Benchmark.bmbm(10) do |x|
  x.report("method1") { method1 }
  x.report("method2") { method2 }
  x.compare!
end
```

## Memory Profiling

```ruby
require 'objspace'

# ObjectSpace.memsize_of
def memory_usage(obj)
  ObjectSpace.memsize_of(obj)
end

str = "hello" * 1000
puts "String size: #{memory_usage(str)} bytes"

array = [1, 2, 3] * 1000
puts "Array size: #{memory_usage(array)} bytes"

hash = { a: 1, b: 2 } * 1000
puts "Hash size: #{memory_usage(hash)} bytes"

# GC.stat — garbage collector statistics
puts "GC.stat:"
puts "  count: #{GC.stat[:count]}"
puts "  heap_allocated_pages: #{GC.stat[:heap_allocated_pages]}"
puts "  heap_live_slots: #{GC.stat[:heap_live_slots]}"
puts "  heap_free_slots: #{GC.stat[:heap_free_slots]}"

# ObjectSpace.count_objects
puts "ObjectSpace.count_objects:"
puts "  TOTAL: #{ObjectSpace.count_objects[:TOTAL]}"
puts "  FREE: #{ObjectSpace.count_objects[:FREE]}"
puts "  T_OBJECT: #{ObjectSpace.count_objects[:T_OBJECT]}"
puts "  T_CLASS: #{ObjectSpace.count_objects[:T_CLASS]}"
puts "  T_STRING: #{ObjectSpace.count_objects[:T_STRING]}"
puts "  T_ARRAY: #{ObjectSpace.count_objects[:T_ARRAY]}"
puts "  T_HASH: #{ObjectSpace.count_objects[:T_HASH]}"

# ObjectSpace.each_object — count objects by class
counts = Hash.new(0)
ObjectSpace.each_object do |obj|
  counts[obj.class] += 1
end

puts "Top object types:"
counts.sort_by { |_, count| -count }.first(10).each do |klass, count|
  puts "  #{klass}: #{count}"
end
```

## GC و Memory Management

```ruby
# GC.start — force garbage collection
GC.start
puts "GC started"

# GC.stat before/after
def memory_usage
  GC.stat[:heap_live_slots]
end

puts "Before: #{memory_usage}"

# allocate memory
arrays = []
1000.times { arrays << [1, 2, 3] }

puts "After allocation: #{memory_usage}"

GC.start
puts "After GC: #{memory_usage}"

# ObjectSpace.define_finalizer — cleanup on GC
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
```

## Profiling با debug.sethook

```ruby
# simple profiler using debug.sethook
class SimpleProfiler
  def initialize
    @call_counts = Hash.new(0)
    @total_time = Hash.new(0)
  end

  def profile(&block)
    @start_time = {}
    @end_time = {}

    debug_hook = proc do |event, file, line, id, binding, classname|
      if event == "call"
        key = "#{classname}##{id}"
        @call_counts[key] += 1
        @start_time[key] = Time.now
      elsif event == "return"
        key = "#{classname}##{id}"
        @end_time[key] = Time.now
        @total_time[key] += @end_time[key] - @start_time[key] if @start_time[key]
      end
    end

    debug_hook.call(nil, nil, nil, nil, nil, nil)
    # Note: This is simplified — real profiling needs more complex hook

    block.call
  end

  def report
    puts "Call counts:"
    @call_counts.sort_by { |_, count| -count }.first(10).each do |method, count|
      puts "  #{method}: #{count} calls"
    end
  end
end

# Alternative: manual timing
def time_method(name)
  start = Time.now
  yield
  elapsed = Time.now - start
  puts "#{name}: #{elapsed.round(4)}s"
end

time_method("sleep 0.1") { sleep 0.1 }
time_method("array sum") { (1..1000).to_a.sum }
time_method("string concat") { "a" * 1000000 }
```

## Performance Optimization Tips

```ruby
# 1. Use appropriate data structures
# Array for ordered data, Hash for lookup, Set for uniqueness

# 2. Avoid unnecessary object creation
# Bad: creates new array each time
result = []
1000.times { result << [1, 2, 3] }

# Good: reuse array
result = Array.new(1000) { [1, 2, 3] }

# 3. Use symbols for keys
# Bad: string keys (creates new string each time)
hash = { "key" => 1 }

# Good: symbol keys (interned)
hash = { key: 1 }

# 4. Use each instead of for
# Bad: for loop (creates range object)
for i in 1..1000
  puts i
end

# Good: each (no range object)
(1..1000).each { |i| puts i }

# 5. Use lazy enumerators for large datasets
numbers = (1..Float::INFINITY).lazy
  .select { |n| n.even? }
  .first(10)
puts numbers  # => [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]

# 6. Use tap for method chaining
def create_user
  User.new.tap do |u|
    u.name = "John"
    u.email = "john@example.com"
    u.age = 30
  end
end

# 7. Use ||= for memoization
def expensive_calculation
  @expensive ||= calculate_expensive_value
end

# 8. Freeze immutable objects
CONFIG = { host: "localhost", port: 3000 }.freeze
```

## کد این جلسه

`code/main.rb` — دمو benchmark و profiling.
