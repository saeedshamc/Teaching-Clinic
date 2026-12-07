# جلسه ۲۱ — yield عمیق و Custom Iterators

## اهداف یادگیری
- yield در عمق
- Multiple yields
- yield با return value
- block_given? و pass block
- Custom iterators
- Iterator patterns

## yield در عمق

```ruby
# basic yield
def greet
  yield
end
greet { puts "Hello" }

# yield با parameters
def process_items
  yield 1
  yield 2
  yield 3
end
process_items { |x| puts "Item: #{x}" }

# yield با return value
def calculate
  result = yield(5)
  puts "Block returned: #{result}"
  result * 2
end

final = calculate { |x| x + 10 }
puts "Final: #{final}"  # => 30
```

## Multiple Yields

```ruby
# yield multiple times
def each_number
  yield 1
  yield 2
  yield 3
  yield 4
  yield 5
end

each_number { |n| puts n }

# yield with state
def countdown
  5.downto(1) do |i|
    yield i
  end
end

countdown { |i| puts "#{i}..." }
```

## yield با Return Value

```ruby
# block return value
def process
  result = yield
  puts "Block returned: #{result}"
  result
end

process { "Hello" }
process { 42 }
process { [1, 2, 3] }

# yield with arguments and return
def transform
  value = yield(10)
  puts "Transformed: #{value}"
  value * 2
end

transform { |x| x + 5 }  # => 30
```

## block_given? و Pass Block

```ruby
# check if block given
def maybe_yield
  if block_given?
    yield
  else
    puts "No block given"
  end
end

maybe_yield { puts "Has block" }
maybe_yield

# pass block to another method
def outer
  inner { |x| yield(x) }
end

def inner
  yield 42
end

outer { |x| puts "Got #{x}" }

# &block parameter
def with_block(&block)
  block.call(1)
  block.call(2)
end

with_block { |x| puts "Block: #{x}" }

# pass &block to another method
def pass_block(&block)
  another_method(&block)
end

def another_method
  yield "Hello"
end

pass_block { |msg| puts msg }
```

## Custom Iterators

### Basic Iterator

```ruby
# custom iterator class
class NumberSequence
  def initialize(start, finish)
    @start = start
    @finish = finish
  end

  def each
    current = @start
    while current <= @finish
      yield current
      current += 1
    end
  end
end

seq = NumberSequence.new(1, 5)
seq.each { |n| puts n }

# with include Enumerable
class Range2
  include Enumerable

  def initialize(start, finish)
    @start = start
    @finish = finish
  end

  def each
    current = @start
    while current <= @finish
      yield current
      current += 1
    end
  end
end

range = Range2.new(1, 10)
puts "Map: #{range.map { |x| x * 2 }.inspect}"
puts "Select: #{range.select(&:even?).inspect}"
puts "Sum: #{range.sum}"
```

### Iterator with State

```ruby
# iterator with internal state
class Fibonacci
  include Enumerable

  def initialize(limit)
    @limit = limit
  end

  def each
    a, b = 0, 1
    @limit.times do
      yield a
      a, b = b, a + b
    end
  end
end

fib = Fibonacci.new(10)
puts "Fibonacci: #{fib.to_a.inspect}"
puts "Sum: #{fib.sum}"
puts "Select even: #{fib.select(&:even?).inspect}"
```

### Iterator with Filtering

```ruby
# iterator with built-in filtering
class EvenNumbers
  include Enumerable

  def initialize(limit)
    @limit = limit
  end

  def each
    (1..@limit).each do |i|
      yield i if i.even?
    end
  end
end

evens = EvenNumbers.new(20)
puts "Even numbers: #{evens.to_a.inspect}"
puts "Count: #{evens.count}"
```

## Iterator Patterns

### External Iterator

```ruby
# external iterator — maintains state
class Iterator
  def initialize(collection)
    @collection = collection
    @index = 0
  end

  def next
    return nil if @index >= @collection.size
    item = @collection[@index]
    @index += 1
    item
  end

  def peek
    @collection[@index]
  end

  def rewind
    @index = 0
  end

  def has_next?
    @index < @collection.size
  end
end

iter = Iterator.new([1, 2, 3, 4, 5])
while iter.has_next?
  puts iter.next
end
```

### Internal Iterator (with blocks)

```ruby
# internal iterator — uses blocks
def each_item(collection)
  collection.each { |item| yield item }
end

[1, 2, 3].each do |x|
  puts x * 2
end
```

## Performance Tips

```ruby
# blocks are faster than procs for simple iteration
# but procs provide more flexibility

# use each_with_object for accumulation
def sum_with_object(array)
  array.each_with_object(0) do |x, sum|
    sum + x
  end
end

# or use inject
array.inject(:+)
```

## کد این جلسه

`code/main.rb` — دمو yield و custom iterators.
