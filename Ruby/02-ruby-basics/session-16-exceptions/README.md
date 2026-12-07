# جلسه ۱۶ — Exceptions

## اهداف یادگیری
- Exception hierarchy
- raise و rescue
- begin/ensure
- Custom exceptions
- Exception handling patterns
- Error propagation

## Exception Hierarchy

```
Exception
├── NoMemoryError
├── ScriptError
│   ├── LoadError
│   └── NotImplementedError
├── SecurityError
├── SignalException
│   └── Interrupt
├── StandardError (most common)
│   ├── ArgumentError
│   ├── NameError
│   │   └── NoMethodError
│   ├── TypeError
│   ├── ZeroDivisionError
│   ├── RuntimeError
│   ├── IndexError
│   ├── RangeError
│   ├── IOError
│   ├── EOFError
│   ├── KeyError
│   ├── StopIteration
│   └── ...
└── SystemExit
```

## raise و rescue

```ruby
# raise exception
raise "Something went wrong"           # RuntimeError
raise ArgumentError, "Invalid arg"     # ArgumentError
raise ArgumentError.new("Invalid")     # ArgumentError

# rescue exception
begin
  # code that might fail
  1 / 0
rescue ZeroDivisionError => e
  puts "Division by zero: #{e.message}"
rescue => e
  puts "Error: #{e.message}"
  puts e.backtrace.first(3)
end
```

## begin/ensure

```ruby
# ensure always runs
def with_file(filename)
  file = File.open(filename, "w")
  yield file
ensure
  file.close if file
end

# begin/ensure without rescue
begin
  risky_operation
ensure
  cleanup
end
```

## rescue Modifier

```ruby
# inline rescue
result = risky_operation rescue "default"

# or with specific error
result = JSON.parse(data) rescue {}
```

## Multiple rescue

```ruby
begin
  # code
rescue ArgumentError => e
  puts "Argument error: #{e.message}"
rescue TypeError => e
  puts "Type error: #{e.message}"
rescue => e
  puts "Other error: #{e.message}"
end
```

## Custom Exceptions

```ruby
# define custom exception
class ValidationError < StandardError
  attr_reader :field, :value

  def initialize(field, value, message = nil)
    @field = field
    @value = value
    super(message || "Validation failed for #{field}")
  end
end

class NotFoundError < StandardError
  def initialize(resource)
    super("#{resource} not found")
  end
end

# raise custom exception
raise ValidationError.new(:email, "invalid", "Email format invalid")
raise NotFoundError.new("User")

# rescue custom exception
begin
  # code
rescue ValidationError => e
  puts "Validation error: #{e.message}"
  puts "Field: #{e.field}"
rescue NotFoundError => e
  puts "Not found: #{e.message}"
end
```

## Exception Handling Patterns

### Retry

```ruby
attempts = 0
begin
  attempts += 1
  # risky operation
  raise "Temporary failure" if attempts < 3
rescue => e
  retry if attempts < 3
  raise
end
```

### Catch/Throw

```ruby
# catch/throw for non-local exits
def find_user(id)
  catch(:not_found) do
    users.each do |user|
      return user if user.id == id
    end
    throw :not_found
  end
  nil
end
```

### Ensure for Cleanup

```ruby
# ensure always runs, even on exception
def process_file
  file = File.open("data.txt")
  begin
    # process file
    file.each_line { |line| puts line }
  ensure
    file.close
    puts "File closed"
  end
end
```

## Exception Information

```ruby
begin
  1 / 0
rescue => e
  puts "Class: #{e.class}"
  puts "Message: #{e.message}"
  puts "Backtrace:"
  puts e.backtrace.first(5)
  puts "Cause: #{e.cause.inspect}"
end
```

## Performance Tips

```ruby
# exceptions are expensive — use sparingly
# prefer if/else for expected cases
# use exceptions for exceptional cases

# bad — exception for control flow
begin
  result = hash.fetch(key)
rescue KeyError
  result = default
end

# good — use fetch with default
result = hash.fetch(key, default)
```

## کد این جلسه

`code/main.rb` — دمو exceptions.
