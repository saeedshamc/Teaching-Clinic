# جلسه ۶۹ — raise/catch/throw Demo
puts "=== raise/catch/throw الگوها ==="

# throw/catch basics
puts "\n--- throw/catch Basics ---"
catch(:done) do
  puts "Start"
  throw(:done, "early exit")
  puts "Never reached"
end

result = catch(:result) do
  throw(:result, 42)
  "never reached"
end
puts "result: #{result}"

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

# throw/catch vs raise/rescue
puts "\n--- throw/catch vs raise/rescue ---"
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
puts "found: #{find_in_nested(nested, "target").inspect}"

def divide(a, b)
  raise ZeroDivisionError, "Division by zero" if b == 0
  a / b
rescue ZeroDivisionError => e
  puts "Error: #{e.message}"
  nil
end

puts "divide(10, 2): #{divide(10, 2)}"
puts "divide(10, 0): #{divide(10, 0)}"

# Early Return Pattern
puts "\n--- Early Return Pattern ---"
def process_user(user)
  catch(:invalid) do
    throw(:invalid, "Name required") if user[:name].empty?
    throw(:invalid, "Email invalid") unless user[:email] =~ /@/
    throw(:invalid, "Age must be positive") if user[:age] < 0

    { success: true, user: user }
  end || { success: false }
end

puts "valid user: #{process_user({ name: "John", email: "john@example.com", age: 30 }).inspect}"
puts "invalid user: #{process_user({ name: "", email: "invalid", age: -5 }).inspect}"

# Loop Break Pattern
puts "\n--- Loop Break Pattern ---"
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

puts "find pair sum 7: #{find_pair([1, 2, 3, 4, 5], 7).inspect}"

# State Machine Pattern
puts "\n--- State Machine Pattern ---"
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
puts "start: #{sm.transition(:start)}"
puts "pause: #{sm.transition(:pause)}"
puts "resume: #{sm.transition(:resume)}"
puts "finish: #{sm.transition(:finish)}"
puts "start again: #{sm.transition(:start).inspect}"

# Fiber-based Generators
puts "\n--- Fiber-based Generators ---"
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

gen = Generator.new do |g|
  a, b = 0, 1
  loop do
    g.yield(a)
    a, b = b, a + b
  end
end

puts "fibonacci:"
10.times do
  print "#{gen.next} "
end
puts

# Nested Error Handling
puts "\n--- Nested Error Handling ---"
def process_order(order)
  catch(:order_error) do
    throw(:order_error, "Invalid order") unless order[:items].any?

    order[:items].each do |item|
      catch(:item_error) do
        throw(:item_error, "Invalid item") unless item[:price] > 0
        throw(:item_error, "Out of stock") if item[:stock] == 0

        puts "Processing #{item[:name]}"
      end
    end

    { success: true, order: order }
  end
end

order = {
  items: [
    { name: "Item1", price: 100, stock: 5 },
    { name: "Item2", price: 0, stock: 10 }
  ]
}

puts process_order(order).inspect

# Practical Patterns
puts "\n--- Practical Patterns ---"

# Search Algorithm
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

puts "dfs find :f: #{dfs(graph, :a, :f).inspect}"

# Transaction Pattern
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

puts "transaction: #{transaction}"

puts "\nSESSION69-OK"
