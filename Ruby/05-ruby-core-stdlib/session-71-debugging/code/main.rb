# جلسه ۷۱ — Debugging Demo
puts "=== Debugging ==="

# byebug (simulated — real byebug requires gem)
puts "\n--- byebug (concept) ---"
puts "byebug commands:"
puts "  step, next, finish, continue"
puts "  break, delete, info, where"
puts "  up, down, list, p, eval"
puts "\nUsage: require 'byebug' then 'debugger' in code"

# pry (simulated)
puts "\n--- pry (concept) ---"
puts "pry commands:"
puts "  ls, show-doc, show-src, hist"
puts "  whereami, exit"
puts "\nUsage: require 'pry' then 'binding.pry' in code"

# debug.sethook / TracePoint
puts "\n--- TracePoint ---"
class Tracer
  def initialize
    @events = []
  end

  def trace(&block)
    trace_point = TracePoint.new(:call, :return, :line) do |tp|
      @events << {
        event: tp.event,
        method: tp.method_id,
        line: tp.lineno,
        class: tp.self.class
      }
    end

    trace_point.enable
    block.call
    trace_point.disable

    @events
  end

  def report
    puts "Events captured: #{@events.size}"
    @events.first(10).each do |event|
      puts "  #{event[:event]}: #{event[:class]}##{event[:method]} line #{event[:line]}"
    end
  end
end

def test_function(x, y)
  result = x + y
  result * 2
end

tracer = Tracer.new
events = tracer.trace do
  test_function(10, 20)
end

puts "Trace events: #{events.size}"
tracer.report

# Logging
puts "\n--- Logging ---"
require 'logger'

logger = Logger.new(STDOUT)
logger.level = Logger::DEBUG

def process_order(order, logger)
  logger.debug("Processing order #{order[:id]}")

  begin
    validate_order(order, logger)
    logger.debug("Order validated")

    process_payment(order, logger)
    logger.debug("Payment processed")

    ship_order(order, logger)
    logger.debug("Order shipped")

    logger.info("Order #{order[:id]} completed")
  rescue => e
    logger.error("Order #{order[:id]} failed: #{e.message}")
    raise
  end
end

def validate_order(order, logger)
  logger.debug("Validating order #{order[:id]}")
  raise "Invalid order" unless order[:items].any?
end

def process_payment(order, logger)
  logger.debug("Processing payment for order #{order[:id]}")
end

def ship_order(order, logger)
  logger.debug("Shipping order #{order[:id]}")
end

order = { id: 123, items: [{ name: "Item1" }] }
process_order(order, logger)

# Error handling with backtrace
puts "\n--- Backtrace Analysis ---"
begin
  raise "Test error"
rescue => e
  puts "Error: #{e.message}"
  puts "Backtrace (first 3):"
  e.backtrace.first(3).each { |line| puts "  #{line}" }
end

# Assertion testing
puts "\n--- Assertion Testing ---"
def process_data(data)
  raise "Data is nil" if data.nil?
  raise "Data is empty" if data.empty?
  raise "Invalid data type" unless data.is_a?(Array)

  data.sum
end

puts "process_data([1,2,3]): #{process_data([1, 2, 3])}"

begin
  process_data(nil)
rescue => e
  puts "Error: #{e.message}"
end

begin
  process_data("not array")
rescue => e
  puts "Error: #{e.message}"
end

# Common debugging techniques
puts "\n--- Common Techniques ---"

# Print debugging
def calculate_discount(price, quantity)
  puts "DEBUG: price=#{price}, quantity=#{quantity}"
  discount = price * quantity * 0.1
  puts "DEBUG: discount=#{discount}"
  discount
end

puts "calculate_discount(100, 2): #{calculate_discount(100, 2)}"

# Caller location
def debug_location
  puts "Called from: #{caller.first}"
end

debug_location

# Object inspection
puts "\n--- Object Inspection ---"
obj = { name: "John", age: 30 }
puts "inspect: #{obj.inspect}"
puts "to_s: #{obj}"
puts "class: #{obj.class}"
puts "methods: #{obj.methods.first(5).inspect}"

puts "\nSESSION71-OK"
