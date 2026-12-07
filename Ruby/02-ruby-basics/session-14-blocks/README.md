# جلسه ۱۴ — Blocks

## اهداف یادگیری
- Block syntax و behavior
- yield vs &block
- Block parameters و destructuring
- Blocks vs Procs vs Lambdas
- Practical block patterns
- Custom iterators

## Block Syntax

```ruby
# braces — single line
[1, 2, 3].each { |x| puts x }

# do...end — multi-line
[1, 2, 3].each do |x|
  puts x
  puts "---"
end

# no parameters
5.times { puts "Hello" }

# multiple parameters
{ a: 1, b: 2 }.each { |k, v| puts "#{k}: #{v}" }
```

## yield vs &block

```ruby
# yield — implicit block call
def each_item
  yield 1
  yield 2
  yield 3
end

each_item { |x| puts x }

# &block — explicit block parameter
def with_block(&block)
  block.call(1)
  block.call(2)
  block.call(3)
end

with_block { |x| puts x }

# both work the same
def flexible
  if block_given?
    yield
  else
    puts "No block"
  end
end
```

## Block Parameters و Destructuring

```ruby
# single parameter
[1, 2, 3].each { |x| puts x }

# multiple parameters (auto-destructured)
[[1, 2], [3, 4]].each { |a, b| puts "#{a} + #{b} = #{a + b}" }

# hash destructuring
{ name: "Alice", age: 30 }.each { |k, v| puts "#{k}: #{v}" }

# nested destructuring
[[1, [2, 3]], [4, [5, 6]]].each do |a, (b, c)|
  puts "#{a}, #{b}, #{c}"
end

# splat in block
[1, 2, 3].each_with_index do |x, *rest|
  puts "#{x} at #{rest.first}"
end
```

## Blocks vs Procs vs Lambdas

```ruby
# block — anonymous code passed to method
# proc — block converted to object
# lambda — strict version of proc

# block
def with_block
  yield
end

# proc
proc_obj = proc { |x| x * 2 }

# lambda
lambda_obj = ->(x) { x * 2 }

# block to proc
def capture(&block)
  block
end

p = capture { |x| x * 2 }
puts p.call(5)  # => 10
```

## Practical Block Patterns

### Iteration

```ruby
# custom iterator
class Deck
  def initialize
    @cards = [:A, :K, :Q, :J, :10, :9, :8, :7, :6, :5, :4, :3, :2]
  end

  def each
    @cards.each { |card| yield card }
  end
end

deck = Deck.new
deck.each { |card| puts card }
```

### Resource Management

```ruby
# with pattern
def with_file(filename)
  file = File.open(filename, "w")
  yield file
ensure
  file.close
end

with_file("test.txt") do |f|
  f.puts "Hello"
end
```

### Transaction

```ruby
# transaction pattern
def transaction(&block)
  begin
    yield
    puts "Committed"
  rescue => e
    puts "Rolled back: #{e.message}"
  end
end

transaction do
  # database operations
  raise "Error" if rand > 0.5
end
```

### Benchmark

```ruby
# benchmark block
def benchmark
  start = Time.now
  result = yield
  duration = Time.now - start
  puts "Took #{duration}s"
  result
end

benchmark do
  sleep(0.1)
end
```

## Block Return Behavior

```ruby
# blocks return from the block, not the method
def test
  result = yield
  puts "Result: #{result}"
  "method return"
end

test { "block return" }
# => Result: block return
# => method return (last line)

# but in some cases, block return affects method
def early_return
  yield
  puts "After yield"
end

early_return { return "from block" }
# => "from block" (method exits)
```

## Custom Iterators

```ruby
class Range
  def my_each
    current = self.begin
    while current <= self.end
      yield current
      current += 1
    end
  end
end

(1..5).my_each { |x| puts x }

# or use Enumerable
class MyRange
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

MyRange.new(1, 5).map { |x| x * 2 }
```

## Performance Tips

```ruby
# blocks are fast — no object allocation for simple cases
# but blocks passed to methods have overhead

# for hot paths, prefer direct method calls
# for abstraction, blocks provide flexibility

# avoid creating many small blocks in loops
# but blocks are cheap compared to method calls
```

## کد این جلسه

`code/main.rb` — دمو blocks.
