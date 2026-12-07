# جلسه ۲۴ — Closures Demo
puts "=== Closures Demo ==="

# Basic closure
puts "\n--- Basic Closure ---"
def make_counter
  count = 0
  -> { count += 1 }
end

counter = make_counter
puts "Counter: #{counter.call}, #{counter.call}, #{counter.call}"

# Closure captures environment
puts "\n--- Captures Environment ---"
def outer
  x = 10
  y = 20
  -> { x + y }
end

closure = outer
puts "Closure result: #{closure.call}"

# Factory pattern
puts "\n--- Factory Pattern ---"
def make_multiplier(factor)
  ->(x) { x * factor }
end

double = make_multiplier(2)
triple = make_multiplier(3)
puts "double(5): #{double.call(5)}"
puts "triple(5): #{triple.call(5)}"

# Memoization
puts "\n--- Memoization ---"
def memoize(&block)
  cache = {}
  ->(key) do
    cache[key] ||= block.call(key)
  end
end

expensive = memoize do |n|
  puts "  Computing #{n}..."
  sleep(0.05)
  n * n
end

puts "expensive(5): #{expensive.call(5)}"
puts "expensive(5) again: #{expensive.call(5)}"
puts "expensive(6): #{expensive.call(6)}"

# Event handlers
puts "\n--- Event Handlers ---"
class EventEmitter
  def initialize
    @callbacks = Hash.new { |h, k| h[k] = [] }
  end

  def on(event, &callback)
    @callbacks[event] << callback
  end

  def emit(event, *args)
    @callbacks[event].each { |cb| cb.call(*args) }
  end
end

emitter = EventEmitter.new
emitter.on(:click) { |x, y| puts "  Clicked at #{x}, #{y}" }
emitter.emit(:click, 100, 200)

# Loop variable capture problem
puts "\n--- Loop Variable Capture ---"
def create_functions
  funcs = []
  3.times do |i|
    funcs << -> { i }
  end
  funcs
end

funcs = create_functions
puts "Problem (all same): #{funcs.map(&:call).inspect}"

# Solution
def create_functions_fixed
  funcs = []
  3.times do |i|
    value = i
    funcs << -> { value }
  end
  funcs
end

funcs_fixed = create_functions_fixed
puts "Fixed: #{funcs_fixed.map(&:call).inspect}"

# Stateful processor
puts "\n--- Stateful Processor ---"
def create_processor
  count = 0
  total = 0

  ->(value) do
    count += 1
    total += value
    { count: count, total: total, average: total.to_f / count }
  end
end

processor = create_processor
5.times do |i|
  result = processor.call(i + 1)
  puts "  #{result[:count]}: #{result[:total]} (avg: #{result[:average].round(2)})"
end

# Iterator factory
puts "\n--- Iterator Factory ---"
def range_iterator(start, finish)
  current = start
  -> do
    if current <= finish
      result = current
      current += 1
      result
    else
      nil
    end
  end
end

iter = range_iterator(1, 5)
puts "Iterator: #{iter.call}, #{iter.call}, #{iter.call}, #{iter.call}, #{iter.call}, #{iter.call.inspect}"

puts "\nSESSION24-OK"
