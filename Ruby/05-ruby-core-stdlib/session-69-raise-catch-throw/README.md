# جلسه ۶۹ — raise/catch/throw الگوها

## اهداف یادگیری
- throw/catch برای non-local exits
- تفاوت throw/catch با raise/rescue
- Fiber-based generators
- Exception vs throw semantics
- Practical patterns برای complex control flow
- Nested error handling

## throw و catch

```ruby
# throw/catch — non-local exit (not exception!)
# catch(:symbol) { ... } — defines catch point
# throw(:symbol, value) — jumps to catch point

catch(:done) do
  puts "Start"
  throw(:done, "early exit")
  puts "Never reached"
end
# => "Start"
# => "early exit"

# with value
result = catch(:result) do
  throw(:result, 42)
  "never reached"
end
puts result  # => 42

# nested catch
catch(:outer) do
  puts "Outer start"
  catch(:inner) do
    puts "Inner start"
    throw(:inner, "inner value")
    puts "Inner end"
  end
  puts "After inner"
  throw(:outer, "outer value")
  puts "Outer end"
end
# => "Outer start"
# => "Inner start"
# => "inner value"
# => "After inner"
# => "outer value"
```

## throw/catch vs raise/rescue

```ruby
# throw/catch — for non-local exits (not errors)
# Use when: you want to exit early from nested blocks
# Example: search algorithm finding result

def find_in_nested(data, target)
  catch(:found) do
    data.each do |item|
      case item
      when Hash
        item.each_value do |value|
          throw(:found, value) if value == target
        end
      when Array
        item.each do |subitem|
          throw(:found, subitem) if subitem == target
        end
      else
        throw(:found, item) if item == target
      end
    end
    nil
  end
end

nested = { a: [1, 2, 3], b: { c: "target", d: 4 } }
puts find_in_nested(nested, "target")  # => "target"

# raise/rescue — for errors
# Use when: something went wrong and needs handling
def divide(a, b)
  raise ZeroDivisionError, "Division by zero" if b == 0
  a / b
rescue ZeroDivisionError => e
  puts "Error: #{e.message}"
  nil
end

puts divide(10, 2)  # => 5
puts divide(10, 0)  # => nil (with error)
```

## throw/catch الگوها

### Early Return Pattern

```ruby
# use throw/catch for early return from nested blocks
def process_user(user)
  catch(:invalid) do
    throw(:invalid, "Name required") if user[:name].empty?
    throw(:invalid, "Email invalid") unless user[:email] =~ /@/
    throw(:invalid, "Age must be positive") if user[:age] < 0

    # process valid user
    { success: true, user: user }
  end || { success: false }
end

puts process_user({ name: "John", email: "john@example.com", age: 30 }).inspect
puts process_user({ name: "", email: "invalid", age: -5 }).inspect
```

### Loop Break Pattern

```ruby
# break out of nested loops
def find_pair(numbers, target_sum)
  catch(:found) do
    numbers.each_with_index do |a, i|
      numbers.each_with_index do |b, j|
        next if i >= j
        throw(:found, [a, b]) if a + b == target_sum
      end
    end
    nil
  end
end

puts find_pair([1, 2, 3, 4, 5], 7).inspect  # => [2, 5] or [3, 4]
```

### State Machine Pattern

```ruby
# state machine with throw/catch
class StateMachine
  def initialize
    @state = :idle
    @transitions = {
      idle: { start: :running, stop: :idle },
      running: { pause: :paused, stop: :idle, finish: :completed },
      paused: { resume: :running, stop: :idle },
      completed: {}
    }
  end

  def transition(event)
    catch(:invalid_transition) do
      new_state = @transitions[@state][event]
      throw(:invalid_transition, "Invalid transition: #{@state} -> #{event}") unless new_state

      @state = new_state
      @state
    end
  end

  def state
    @state
  end
end

sm = StateMachine.new
puts sm.transition(:start)   # => :running
puts sm.transition(:pause)   # => :paused
puts sm.transition(:resume)  # => :running
puts sm.transition(:finish)  # => :completed
puts sm.transition(:start)   # => nil (invalid)
```

## Fiber-based Generators

```ruby
# Fiber for generators
class Generator
  def initialize(&block)
    @fiber = Fiber.new do
      block.call(self)
    end
  end

  def yield(value)
    Fiber.yield(value)
  end

  def next
    @fiber.resume
  end

  def done?
    !@fiber.alive?
  end
end

# fibonacci generator
gen = Generator.new do |g|
  a, b = 0, 1
  loop do
    g.yield(a)
    a, b = b, a + b
  end
end

10.times do
  puts gen.next
end
# => 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
```

## Nested Error Handling

```ruby
# nested error handling with context
def process_order(order)
  catch(:order_error) do
    # validate
    throw(:order_error, "Invalid order") unless order[:items].any?

    # process items
    order[:items].each do |item|
      catch(:item_error) do
        throw(:item_error, "Invalid item") unless item[:price] > 0
        throw(:item_error, "Out of stock") if item[:stock] == 0

        # process item
        puts "Processing #{item[:name]}"
      end
    end

    # finalize
    { success: true, order: order }
  end
end

order = {
  items: [
    { name: "Item1", price: 100, stock: 5 },
    { name: "Item2", price: 0, stock: 10 }  # invalid price
  ]
}

puts process_order(order).inspect
```

## Practical Patterns

### Search Algorithm

```ruby
# depth-first search with early exit
def dfs(graph, start, target)
  visited = Set.new

  catch(:found) do
    search = lambda do |node|
      return if visited.include?(node)
      visited << node

      throw(:found, node) if node == target

      graph[node].each { |neighbor| search.call(neighbor) }
    end

    search.call(start)
    nil
  end
end

graph = {
  a: [:b, :c],
  b: [:d, :e],
  c: [:f],
  d: [],
  e: [:f],
  f: []
}

puts dfs(graph, :a, :f).inspect  # => :f
```

### Transaction Pattern

```ruby
# transaction with rollback
def transaction
  operations = []

  catch(:rollback) do
    operations << -> { puts "Operation 1" }
    operations << -> { puts "Operation 2" }
    operations << -> { throw(:rollback) }
    operations << -> { puts "Operation 3" }

    operations.each(&:call)
    :committed
  end || :rolled_back
end

puts transaction  # => :rolled_back
```

## کد این جلسه

`code/main.rb` — دمو throw/catch الگوها.
