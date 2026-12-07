# جلسه ۶۷ — Exceptions عمیق

## اهداف یادگیری
- Exception hierarchy در Ruby
- rescue با specific exception classes
- ensure برای cleanup
- retry و raise
- Exception handling patterns
- Custom error handling

## Exception Hierarchy

```ruby
# Ruby exception hierarchy
Exception
├── NoMemoryError
├── ScriptError
│   ├── LoadError
│   ├── NotImplementedError
│   └── SyntaxError
├── SecurityError
├── SignalException
│   ├── Interrupt
│   └── SystemExit
├── StandardError          # Most common — rescue this by default
│   ├── ArgumentError
│   ├── IOError
│   ├── IndexError
│   ├── NoMethodError
│   ├── NameError
│   ├── RuntimeError
│   ├── TypeError
│   ├── ZeroDivisionError
│   └── ...
└── SystemCallError
    ├── Errno::ENOENT
    ├── Errno::EACCES
    └── ...
```

## rescue با Specific Classes

```ruby
# rescue specific exceptions
def divide(a, b)
  a / b
rescue ZeroDivisionError => e
  puts "Division by zero: #{e.message}"
  nil
rescue TypeError => e
  puts "Type error: #{e.message}"
  nil
end

puts divide(10, 2)   # => 5
puts divide(10, 0)   # => nil (with error message)
puts divide(10, "a") # => nil (with error message)

# rescue multiple exceptions
def process(data)
  data.upcase
rescue ArgumentError, TypeError => e
  puts "Error: #{e.message}"
  nil
end

# rescue all StandardError (default)
def risky_operation
  raise "Something went wrong"
rescue => e  # same as rescue StandardError
  puts "Caught: #{e.message}"
end
```

## ensure برای Cleanup

```ruby
# ensure always runs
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

puts read_file("test.txt")
puts read_file("nonexistent.txt")

# ensure with begin/end
def process_data
  data = fetch_data
  process(data)
rescue => e
  puts "Error: #{e.message}"
ensure
  cleanup_resources
  puts "Cleanup done"
end
```

## retry و raise

```ruby
# retry — retry the block
def fetch_with_retry(url, max_retries = 3)
  attempts = 0
  begin
    attempts += 1
    puts "Attempt #{attempts}"
    fetch(url)
  rescue NetworkError => e
    if attempts < max_retries
      sleep(1)
      retry
    else
      raise
    end
  end
end

# raise with custom message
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

# raise with exception class and message
raise RuntimeError, "Custom error message"
raise ArgumentError.new("Invalid argument")
```

## Exception Handling Patterns

### Result Object Pattern

```ruby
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
```

### Circuit Breaker Pattern

```ruby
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

begin
  breaker.call { raise "Service error" }
rescue => e
  puts "Error: #{e.message}"
end
```

### Error Aggregation

```ruby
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
      backtrace: e.backtrace.first(5)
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
```

## کد این جلسه

`code/main.rb` — دمو exceptions عمیق.
