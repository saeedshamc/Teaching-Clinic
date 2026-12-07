# جلسه ۴۹ — Enumerable module پیاده‌سازی

## اهداف یادگیری
- Enumerable module چیست
- `each` را پیاده کنید تا همهٔ Enumerable methods کار کنند
- Custom collection classes
- Enumerable methods overview
- Practical use cases

## Enumerable چیست؟

Enumerable module مجموعه‌ای از methods است که با `each` کار می‌کنند. اگر `each` را پیاده کنید، همهٔ این methods به صورت خودکار در دسترس هستند:

```ruby
module Enumerable
  def map; end
  def select; end
  def reject; end
  def reduce; end
  def find; end
  def detect; end
  def any?; end
  def all?; end
  def none?; end
  def count; end
  def first; end
  def take; end
  def drop; end
  def group_by; end
  def partition; end
  def sort_by; end
  def min; end
  def max; end
  def min_by; end
  def max_by; end
  def sum; end
  def include?; end
  def each_with_index; end
  def each_with_object; end
  # ... و خیلی بیشتر
end
```

## پیاده‌سازی Custom Collection

```ruby
class MyCollection
  include Enumerable

  def initialize(items = [])
    @items = items
  end

  # فقط این را پیاده کنید — بقیه خودکار می‌آیند
  def each(&block)
    @items.each(&block)
  end

  def <<(item)
    @items << item
    self
  end
end

# همهٔ Enumerable methods کار می‌کنند
collection = MyCollection.new([1, 2, 3, 4, 5])
collection << 6

puts collection.map { |x| x * 2 }.inspect     # => [2, 4, 6, 8, 10, 12]
puts collection.select(&:even?).inspect       # => [2, 4, 6]
puts collection.reject(&:even?).inspect       # => [1, 3, 5]
puts collection.reduce(:+).inspect            # => 21
puts collection.find { |x| x > 3 }.inspect    # => 4
puts collection.count                         # => 6
puts collection.first(3).inspect              # => [1, 2, 3]
puts collection.sum                           # => 21
puts collection.include?(4)                   # => true
```

## Custom each با Business Logic

```ruby
class OrderCollection
  include Enumerable

  def initialize(orders = [])
    @orders = orders
  end

  # custom each — فقط valid orders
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

# فقط valid orders برمی‌گردد
puts orders.map(&:id).inspect        # => [1, 3]
puts orders.sum { |o| o.amount }.inspect # => 250
```

## each_with_index و each_with_object

```ruby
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
puts range.map { |x| x * x }.inspect  # => [1, 4, 9, 16, 25]
puts range.select(&:even?).inspect    # => [2, 4]

# each_with_index
range.each_with_index do |num, i|
  puts "#{i}: #{num}"
end

# each_with_object
sum = range.each_with_object(0) { |x, acc| acc + x }
puts "Sum: #{sum}"
```

## Lazy Evaluation با Enumerable

```ruby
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

# lazy evaluation
infinite = InfiniteSequence.new(1)
puts infinite.lazy.map { |x| x * 2 }.take(5).to_a.inspect  # => [2, 4, 6, 8, 10]
puts infinite.lazy.select(&:even?).take(5).to_a.inspect    # => [2, 4, 6, 8, 10]
```

## Practical Use Cases

### Tree Traversal

```ruby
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

# build tree
tree = TreeNode.new(1, [
  TreeNode.new(2, [TreeNode.new(4), TreeNode.new(5)]),
  TreeNode.new(3, [TreeNode.new(6)])
])

puts tree.map { |x| x * 2 }.inspect  # => [2, 4, 8, 10, 6, 12]
puts tree.select(&:even?).inspect    # => [2, 4, 6]
puts tree.reduce(:+).inspect        # => 21
```

### Database Result Set

```ruby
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

puts results.map { |r| r[:name] }.inspect  # => ["Alice", "Bob", "Charlie"]
puts results.select { |r| r[:age] > 28 }.map { |r| r[:name] }.inspect
# => ["Alice", "Charlie"]
```

## Enumerable Methods Cheatsheet

```ruby
collection = [1, 2, 3, 4, 5]

# transformation
collection.map { |x| x * 2 }        # => [2, 4, 6, 8, 10]
collection.flat_map { |x| [x, x] }  # => [1, 1, 2, 2, ...]
collection.select(&:even?)           # => [2, 4]
collection.reject(&:even?)           # => [1, 3, 5]

# aggregation
collection.reduce(:+)               # => 15
collection.sum                       # => 15
collection.count                     # => 5
collection.count(&:even?)            # => 2

# finding
collection.find { |x| x > 3 }       # => 4
collection.detect { |x| x > 3 }     # => 4
collection.any? { |x| x > 3 }       # => true
collection.all? { |x| x > 0 }       # => true
collection.none? { |x| x > 10 }     # => true

# grouping
collection.group_by(&:even?)        # => {true=>[2,4], false=>[1,3,5]}
collection.partition(&:even?)       # => [[2,4], [1,3,5]]
collection.chunk_while { |a,b| b == a + 1 }  # => [[1,2,3,4,5]]

# sorting
collection.sort_by { |x| -x }       # => [5,4,3,2,1]
collection.min                       # => 1
collection.max                       # => 5
collection.min_by { |x| x }         # => 1
collection.max_by { |x| x }         # => 5

# iteration
collection.each { |x| puts x }
collection.each_with_index { |x, i| puts "#{i}: #{x}" }
collection.each_with_object([]) { |x, acc| acc << x * 2 }
```

## کد این جلسه

`code/main.rb` — دمو Enumerable implementation.
