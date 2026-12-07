# پروژهٔ جلسه ۲۴ — Closure Library Solution
puts "=== Closure Library ==="

# Closure library
class ClosureLibrary
  def self.counter
    count = 0
    -> { count += 1 }
  end

  def self.accumulator(initial = 0)
    total = initial
    ->(value) { total += value }
  end

  def self.memoize(&block)
    cache = {}
    ->(key) { cache[key] ||= block.call(key) }
  end

  def self.factory(initial)
    state = initial
    ->(value) do
      state = value
      state
    end
  end

  def self.iterator(start, finish)
    current = start
    -> do
      if current <= finish
        result = current
        current += 1
        result
      end
    end
  end
end

# Test counter
puts "Counter:"
c1 = ClosureLibrary.counter
c2 = ClosureLibrary.counter
puts "  c1: #{c1.call}, #{c1.call}"
puts "  c2: #{c2.call}, #{c2.call}, #{c2.call}"

# Test accumulator
puts "\nAccumulator:"
acc = ClosureLibrary.accumulator(10)
puts "  acc(5): #{acc.call(5)}"
puts "  acc(10): #{acc.call(10)}"
puts "  acc(15): #{acc.call(15)}"

# Test memoization
puts "\nMemoization:"
expensive = ClosureLibrary.memoize do |n|
  puts "  Computing #{n}..."
  sleep(0.05)
  n * n
end
puts "  expensive(10): #{expensive.call(10)}"
puts "  expensive(10) again: #{expensive.call(10)}"
puts "  expensive(20): #{expensive.call(20)}"

# Test factory
puts "\nFactory:"
factory = ClosureLibrary.factory("initial")
puts "  factory('first'): #{factory.call("first")}"
puts "  factory('second'): #{factory.call("second")}"
puts "  factory('third'): #{factory.call("third")}"

# Test iterator
puts "\nIterator:"
iter = ClosureLibrary.iterator(1, 5)
puts "  #{iter.call}, #{iter.call}, #{iter.call}, #{iter.call}, #{iter.call}, #{iter.call.inspect}"

# Event handlers with closures
puts "\nEvent handlers:"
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
emitter.on(:click) { |x, y| puts "  Another handler" }
emitter.emit(:click, 100, 200)

puts "\nPROJECT-COMPLETE"
