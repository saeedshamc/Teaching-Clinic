# جلسه ۶۷ — Exceptions عمیق Demo
puts "=== Exceptions عمیق ==="

# Exception hierarchy
puts "\n--- Exception Hierarchy ---"
puts "StandardError ancestors: #{StandardError.ancestors.first(5).inspect}"
puts "ArgumentError ancestors: #{ArgumentError.ancestors.first(5).inspect}"
puts "ZeroDivisionError ancestors: #{ZeroDivisionError.ancestors.first(5).inspect}"

# rescue با specific classes
puts "\n--- rescue با Specific Classes ---"
def divide(a, b)
  a / b
rescue ZeroDivisionError => e
  puts "Division by zero: #{e.message}"
  nil
rescue TypeError => e
  puts "Type error: #{e.message}"
  nil
end

puts "divide(10, 2): #{divide(10, 2)}"
puts "divide(10, 0): #{divide(10, 0)}"
puts "divide(10, 'a'): #{divide(10, "a")}"

# rescue multiple exceptions
def process(data)
  data.upcase
rescue ArgumentError, TypeError, NoMethodError => e
  puts "Error: #{e.message}"
  nil
end

puts "process('hello'): #{process("hello")}"
puts "process(123): #{process(123)}"

# rescue all StandardError
puts "\n--- rescue All StandardError ---"
def risky_operation
  raise "Something went wrong"
rescue => e
  puts "Caught: #{e.message}"
  puts "Class: #{e.class}"
end

risky_operation

# ensure برای cleanup
puts "\n--- ensure برای Cleanup ---"
def read_file(filename)
  file = File.open(filename, "r")
  content = file.read
  puts "Read #{content.length} bytes"
  content
rescue Errno::ENOENT => e
  puts "File not found: #{filename}"
  nil
ensure
  file&.close if file
  puts "File closed"
end

File.write("test.txt", "Hello World")
puts read_file("test.txt")
puts read_file("nonexistent.txt")
File.delete("test.txt")

# retry و raise
puts "\n--- retry و raise ---"
def validate_age(age)
  raise ArgumentError, "Age must be positive" if age < 0
  raise ArgumentError, "Age must be reasonable" if age > 150
  age
end

begin
  validate_age(-5)
rescue ArgumentError => e
  puts "Error: #{e.message}"
end

begin
  validate_age(200)
rescue ArgumentError => e
  puts "Error: #{e.message}"
end

puts "validate_age(30): #{validate_age(30)}"

# raise with exception class
puts "\n--- raise با Exception Class ---"
begin
  raise RuntimeError, "Custom error message"
rescue RuntimeError => e
  puts "Caught: #{e.message}"
end

begin
  raise ArgumentError.new("Invalid argument")
rescue ArgumentError => e
  puts "Caught: #{e.message}"
end

# Result Object Pattern
puts "\n--- Result Object Pattern ---"
class Result
  attr_reader :value, :error

  def initialize(success, value = nil, error = nil)
    @success = success
    @value = value
    @error = error
  end

  def success?
    @success
  end

  def failure?
    !@success
  end

  def self.success(value)
    new(true, value)
  end

  def self.failure(error)
    new(false, nil, error)
  end
end

def divide_safe(a, b)
  Result.success(a / b)
rescue ZeroDivisionError => e
  Result.failure(e.message)
rescue TypeError => e
  Result.failure(e.message)
end

result = divide_safe(10, 2)
puts "Success: #{result.success?}, Value: #{result.value}"

result = divide_safe(10, 0)
puts "Success: #{result.success?}, Error: #{result.error}"

# Circuit Breaker Pattern
puts "\n--- Circuit Breaker Pattern ---"
class CircuitBreaker
  def initialize(threshold = 5, timeout = 60)
    @threshold = threshold
    @timeout = timeout
    @failures = 0
    @last_failure = nil
    @state = :closed
  end

  def call
    case @state
    when :open
      if Time.now - @last_failure > @timeout
        @state = :half_open
      else
        raise "Circuit breaker is open"
      end
    end

    begin
      result = yield
      on_success
      result
    rescue => e
      on_failure
      raise
    end
  end

  private

  def on_success
    @failures = 0
    @state = :closed
  end

  def on_failure
    @failures += 1
    @last_failure = Time.now
    @state = :open if @failures >= @threshold
  end
end

breaker = CircuitBreaker.new(3, 5)

3.times do |i|
  begin
    breaker.call { raise "Service error #{i + 1}" }
  rescue => e
    puts "Attempt #{i + 1}: #{e.message}"
  end
end

begin
  breaker.call { "success" }
rescue => e
  puts "Circuit open: #{e.message}"
end

# Error Aggregation
puts "\n--- Error Aggregation ---"
class ErrorAggregator
  attr_reader :errors

  def initialize
    @errors = []
  end

  def collect(&block)
    yield
  rescue => e
    @errors << {
      class: e.class,
      message: e.message,
      backtrace: e.backtrace.first(3)
    }
  end

  def has_errors?
    @errors.any?
  end

  def error_count
    @errors.size
  end

  def report
    puts "Errors: #{@errors.size}"
    @errors.each_with_index do |error, i|
      puts "  #{i + 1}. #{error[:class]}: #{error[:message]}"
    end
  end
end

aggregator = ErrorAggregator.new

aggregator.collect { raise "Error 1" }
aggregator.collect { 1 / 0 }
aggregator.collect { nil.foo }

puts "Has errors: #{aggregator.has_errors?}"
puts "Error count: #{aggregator.error_count}"
aggregator.report

puts "\nSESSION67-OK"
