# جلسه ۴۹ — Enumerable Implementation Demo
puts "=== Enumerable Implementation ==="

# basic custom collection
puts "\n--- Basic Custom Collection ---"
class MyCollection
  include Enumerable

  def initialize(items = [])
    @items = items
  end

  def each(&block)
    @items.each(&block)
  end

  def <<(item)
    @items << item
    self
  end
end

collection = MyCollection.new([1, 2, 3, 4, 5])
collection << 6

puts "map: #{collection.map { |x| x * 2 }.inspect}"
puts "select: #{collection.select(&:even?).inspect}"
puts "reject: #{collection.reject(&:even?).inspect}"
puts "reduce: #{collection.reduce(:+).inspect}"
puts "find: #{collection.find { |x| x > 3 }.inspect}"
puts "count: #{collection.count}"
puts "first(3): #{collection.first(3).inspect}"
puts "sum: #{collection.sum}"
puts "include?(4): #{collection.include?(4)}"

# custom each with business logic
puts "\n--- Custom each with Business Logic ---"
class OrderCollection
  include Enumerable

  def initialize(orders = [])
    @orders = orders
  end

  def each(&block)
    @orders.select(&:valid?).each(&block)
  end

  def <<(order)
    @orders << order
    self
  end
end

class Order
  attr_reader :id, :amount, :status

  def initialize(id, amount, status)
    @id = id
    @amount = amount
    @status = status
  end

  def valid?
    @status == :completed
  end
end

orders = OrderCollection.new
orders << Order.new(1, 100, :completed)
orders << Order.new(2, 200, :pending)
orders << Order.new(3, 150, :completed)
orders << Order.new(4, 300, :cancelled)

puts "valid order IDs: #{orders.map(&:id).inspect}"
puts "total amount: #{orders.sum { |o| o.amount }}"
puts "count: #{orders.count}"

# custom range
puts "\n--- Custom Range ---"
class CustomRange
  include Enumerable

  def initialize(start, finish)
    @start = start
    @finish = finish
  end

  def each
    i = @start
    while i <= @finish
      yield i
      i += 1
    end
  end
end

range = CustomRange.new(1, 5)
puts "map: #{range.map { |x| x * x }.inspect}"
puts "select: #{range.select(&:even?).inspect}"
puts "reduce: #{range.reduce(:+).inspect}"

# each_with_index and each_with_object
puts "\n--- each_with_index and each_with_object ---"
range.each_with_index do |num, i|
  puts "  #{i}: #{num}"
end

sum = range.each_with_object(0) { |x, acc| acc + x }
puts "sum via each_with_object: #{sum}"

# infinite sequence with lazy
puts "\n--- Infinite Sequence with Lazy ---"
class InfiniteSequence
  include Enumerable

  def initialize(start = 0)
    @current = start
  end

  def each
    loop do
      yield @current
      @current += 1
    end
  end
end

infinite = InfiniteSequence.new(1)
puts "lazy map take(5): #{infinite.lazy.map { |x| x * 2 }.take(5).to_a.inspect}"
puts "lazy select take(5): #{infinite.lazy.select(&:even?).take(5).to_a.inspect}"

# tree traversal
puts "\n--- Tree Traversal ---"
class TreeNode
  include Enumerable

  attr_reader :value, :children

  def initialize(value, children = [])
    @value = value
    @children = children
  end

  def each(&block)
    yield @value
    @children.each { |child| child.each(&block) }
  end
end

tree = TreeNode.new(1, [
  TreeNode.new(2, [TreeNode.new(4), TreeNode.new(5)]),
  TreeNode.new(3, [TreeNode.new(6)])
])

puts "tree.map: #{tree.map { |x| x * 2 }.inspect}"
puts "tree.select: #{tree.select(&:even?).inspect}"
puts "tree.reduce: #{tree.reduce(:+).inspect}"
puts "tree.count: #{tree.count}"

# database result set
puts "\n--- Database Result Set ---"
class ResultSet
  include Enumerable

  def initialize(rows = [])
    @rows = rows
  end

  def each(&block)
    @rows.each(&block)
  end

  def <<(row)
    @rows << row
    self
  end
end

results = ResultSet.new
results << {name: "Alice", age: 30}
results << {name: "Bob", age: 25}
results << {name: "Charlie", age: 35}

puts "names: #{results.map { |r| r[:name] }.inspect}"
puts "over 28: #{results.select { |r| r[:age] > 28 }.map { |r| r[:name] }.inspect}"
puts "count: #{results.count}"

# enumerable methods cheatsheet
puts "\n--- Enumerable Methods Cheatsheet ---"
collection = [1, 2, 3, 4, 5]

puts "map: #{collection.map { |x| x * 2 }.inspect}"
puts "flat_map: #{collection.flat_map { |x| [x, x] }.inspect}"
puts "select: #{collection.select(&:even?).inspect}"
puts "reject: #{collection.reject(&:even?).inspect}"
puts "reduce: #{collection.reduce(:+).inspect}"
puts "sum: #{collection.sum}"
puts "count: #{collection.count}"
puts "count(&:even?): #{collection.count(&:even?)}"
puts "find: #{collection.find { |x| x > 3 }.inspect}"
puts "detect: #{collection.detect { |x| x > 3 }.inspect}"
puts "any?: #{collection.any? { |x| x > 3 }}"
puts "all?: #{collection.all? { |x| x > 0 }}"
puts "none?: #{collection.none? { |x| x > 10 }}"
puts "group_by: #{collection.group_by(&:even?).inspect}"
puts "partition: #{collection.partition(&:even?).inspect}"
puts "sort_by: #{collection.sort_by { |x| -x }.inspect}"
puts "min: #{collection.min}"
puts "max: #{collection.max}"
puts "min_by: #{collection.min_by { |x| x }.inspect}"
puts "max_by: #{collection.max_by { |x| x }.inspect}"

puts "\nSESSION49-OK"
