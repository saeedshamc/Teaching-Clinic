# جلسه ۷۱ — Debugging

## اهداف یادگیری
- byebug برای interactive debugging
- pry برای enhanced REPL
- debug.sethook برای custom debugging
- Logging و tracing
- Common debugging techniques
- Debugging tools و workflow

## byebug

```ruby
require 'byebug'

def calculate_total(items)
  total = 0
  items.each do |item|
    total += item[:price] * item[:quantity]
  end
  total
end

items = [
  { name: "Laptop", price: 1200, quantity: 1 },
  { name: "Mouse", price: 50, quantity: 2 }
]

# set breakpoint
debugger  # execution pauses here

result = calculate_total(items)
puts result
```

### byebug Commands

```
(byebug) help        # show commands
(byebug) step        # step into method
(byebug) next        # step over
(byebug) finish      # finish current method
(byebug) continue    # continue execution
(byebug) break       # set breakpoint
(byebug) delete      # delete breakpoint
(byebug) info        # show info
(byebug) where       # show backtrace
(byebug) up/down     # navigate stack
(byebug) list        # show code
(byebug) p var       # print variable
(byebug) eval expr   # evaluate expression
```

## pry

```ruby
require 'pry'

def process_data(data)
  result = data.map { |d| d * 2 }
  binding.pry  # pause here
  result.sum
end

process_data([1, 2, 3])
```

### pry Features

```ruby
# pry has all byebug commands plus:
# - ls        # list methods/variables
# - show-doc  # show documentation
# - show-src  # show source code
# - hist      # command history
# - whereami  # show current location
# - exit      # exit pry

# pry console
binding.pry
# => pry(main)> ls
# => pry(main)> result
# => pry(main)> result.class
# => pry(main)> result.inspect
# => pry(main)> exit
```

## debug.sethook

```ruby
# custom debugging with debug.sethook
class Debugger
  def initialize
    @breakpoints = []
    @tracing = false
  end

  def add_breakpoint(file, line)
    @breakpoints << [file, line]
  end

  def trace(&block)
    @tracing = true
    hook = proc do |event, file, line, id, binding, classname|
      if @tracing
        case event
        when "line"
          if @breakpoints.any? { |f, l| f == file && l == line }
            puts "Breakpoint hit: #{file}:#{line}"
            puts "  Local vars: #{binding.local_variables.inspect}"
            puts "  self: #{binding.receiver.inspect}"
          end
        when "call"
          puts "Call: #{classname}##{id}"
        when "return"
          puts "Return: #{classname}##{id}"
        end
      end
    end

    debug_hook = TracePoint.new(:line, :call, :return, &hook)
    debug_hook.enable
    block.call
    debug_hook.disable
    @tracing = false
  end
end

# usage
debugger = Debugger.new
debugger.add_breakpoint(__FILE__, __LINE__ + 5)

def test_function
  x = 10
  y = 20
  x + y
end

debugger.trace do
  test_function
end
```

## Logging و Tracing

```ruby
require 'logger'

# setup logger
logger = Logger.new(STDOUT)
logger.level = Logger::DEBUG

def process_order(order, logger)
  logger.debug("Processing order #{order[:id]}")

  begin
    validate_order(order)
    logger.debug("Order validated")

    process_payment(order)
    logger.debug("Payment processed")

    ship_order(order)
    logger.debug("Order shipped")

    logger.info("Order #{order[:id]} completed")
  rescue => e
    logger.error("Order #{order[:id]} failed: #{e.message}")
    raise
  end
end

def validate_order(order)
  logger.debug("Validating order #{order[:id]}")
  raise "Invalid order" unless order[:items].any?
end

def process_payment(order)
  logger.debug("Processing payment for order #{order[:id]}")
  # payment logic
end

def ship_order(order)
  logger.debug("Shipping order #{order[:id]}")
  # shipping logic
end

# test
order = { id: 123, items: [{ name: "Item1" }] }
process_order(order, logger)
```

## Common Debugging Techniques

### 1. Print Debugging

```ruby
def calculate_discount(price, quantity)
  puts "price: #{price}, quantity: #{quantity}"  # debug
  discount = price * quantity * 0.1
  puts "discount: #{discount}"  # debug
  discount
end
```

### 2. Debugger Statements

```ruby
def complex_method(data)
  # ... code ...
  debugger  # pause here
  # ... more code ...
end
```

### 3. Logging

```ruby
logger.debug("Variable value: #{variable}")
logger.info("Method called with: #{args.inspect}")
logger.warn("Potential issue: #{warning}")
logger.error("Error occurred: #{error.message}")
```

### 4. Backtrace Analysis

```ruby
begin
  risky_operation
rescue => e
  puts "Error: #{e.message}"
  puts "Backtrace:"
  e.backtrace.first(10).each { |line| puts "  #{line}" }
end
```

### 5. Assertion Testing

```ruby
def process_data(data)
  raise "Data is nil" if data.nil?
  raise "Data is empty" if data.empty?
  raise "Invalid data type" unless data.is_a?(Array)

  # process data
end
```

## Debugging Tools

### ruby-debug (IDE integration)

```ruby
# .vscode/launch.json for VS Code
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug Ruby",
      "type": "Ruby",
      "request": "launch",
      "program": "${file}",
      "cwd": "${workspaceRoot}",
      "env": {
        "RUBYOPT": "-rdebug"
      }
    }
  ]
}
```

### debug gem (built-in)

```ruby
# Ruby 3.x has built-in debug
# Run with: ruby --debug script.rb
# Or: debug

# in code
debugger  # requires 'debug' gem
```

## کد این جلسه

`code/main.rb` — دمو debugging techniques.
