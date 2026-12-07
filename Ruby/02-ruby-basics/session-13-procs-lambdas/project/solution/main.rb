# پروژهٔ جلسه ۱۳ — Proc Manager Solution
puts "=== Proc Manager ==="

# Proc manager class
class ProcManager
  def initialize
    @procs = {}
    @lambdas = {}
    @callbacks = Hash.new { |h, k| h[k] = [] }
  end

  def register_proc(name, &block)
    @procs[name] = proc(&block)
  end

  def register_lambda(name, &block)
    @lambdas[name] = ->(*args, **kwargs) { block.call(*args, **kwargs) }
  end

  def call_proc(name, *args)
    @procs[name]&.call(*args)
  end

  def call_lambda(name, *args)
    @lambdas[name]&.call(*args)
  end

  def on(event, &callback)
    @callbacks[event] << callback
  end

  def emit(event, *args)
    @callbacks[event].each { |cb| cb.call(*args) }
  end

  def stats
    puts "Procs: #{@procs.size}"
    puts "Lambdas: #{@lambdas.size}"
    puts "Callbacks: #{@callbacks.size}"
  end
end

manager = ProcManager.new

# Register procs and lambdas
manager.register_proc(:double) { |x| x * 2 }
manager.register_proc(:triple) { |x| x * 3 }
manager.register_lambda(:square) { |x| x * x }
manager.register_lambda(:cube) { |x| x * x * x }

puts "Proc operations:"
puts "  double(5): #{manager.call_proc(:double, 5)}"
puts "  triple(5): #{manager.call_proc(:triple, 5)}"
puts "  square(5): #{manager.call_lambda(:square, 5)}"
puts "  cube(5): #{manager.call_lambda(:cube, 5)}"

# Closure demo
puts "\nClosures:"
def make_counter
  count = 0
  -> { count += 1 }
end

counter1 = make_counter
counter2 = make_counter
puts "  counter1: #{counter1.call}, #{counter1.call}"
puts "  counter2: #{counter2.call}, #{counter2.call}, #{counter2.call}"

# Callback demo
puts "\nCallbacks:"
manager.on(:save) { |data| puts "  Saved: #{data}" }
manager.on(:save) { |data| puts "  Backup: #{data}" }
manager.on(:error) { |msg| puts "  Error: #{msg}" }

manager.emit(:save, "user_data")
manager.emit(:error, "connection_failed")

# Memoization demo
puts "\nMemoization:"
def memoize(&block)
  cache = {}
  ->(key) { cache[key] ||= block.call(key) }
end

expensive = memoize do |n|
  puts "  Computing #{n}..."
  n * n
end

puts "  expensive(10): #{expensive.call(10)}"
puts "  expensive(10) again: #{expensive.call(10)}"
puts "  expensive(20): #{expensive.call(20)}"

# Method objects
puts "\nMethod objects:"
class Calculator
  def add(a, b) = a + b
  def multiply(a, b) = a * b
end

calc = Calculator.new
add_method = calc.method(:add)
mul_method = calc.method(:multiply)
puts "  add(3,4): #{add_method.call(3, 4)}"
puts "  multiply(3,4): #{mul_method.call(3, 4)}"

puts "\nStats:"
manager.stats

puts "\nPROJECT-COMPLETE"
