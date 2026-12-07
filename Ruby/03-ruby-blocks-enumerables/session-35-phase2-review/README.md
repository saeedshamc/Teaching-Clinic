# جلسه ۳۵ — مرور فاز ۲ و Capstone

## اهداف یادگیری
- مرور همهٔ مباحث فاز ۲
- Blocks، Enumerable، Procs/Lambdas، Closures
- Lazy enumerators، Fibers
- Capstone: Data Processing Pipeline

## مرور فاز ۲

### Blocks و Yield

```ruby
# block passing
def greet
  yield "Alice"
end
greet { |name| puts "Hello, #{name}!" }

# block as parameter
def each_with_block(array, &block)
  array.each(&block)
end

# block_given?
def optional_block
  if block_given?
    yield
  else
    puts "No block given"
  end
end
```

### Enumerable

```ruby
# core methods
[1, 2, 3, 4, 5].map { |x| x * 2 }
[1, 2, 3, 4, 5].select(&:even?)
[1, 2, 3, 4, 5].reject(&:even?)
[1, 2, 3, 4, 5].reduce(:+)

# find methods
[1, 2, 3, 4, 5].find { |x| x > 3 }
[1, 2, 3, 4, 5].detect { |x| x > 3 }
[1, 2, 3, 4, 5].any? { |x| x > 3 }
[1, 2, 3, 4, 5].all? { |x| x > 0 }
[1, 2, 3, 4, 5].none? { |x| x > 10 }

# grouping
[1, 2, 3, 4, 5].group_by(&:even?)
[1, 2, 3, 4, 5].partition(&:even?)
[1, 2, 3, 4, 5].chunk_while { |a, b| b == a + 1 }
```

### Procs و Lambdas

```ruby
# proc
proc1 = proc { |x| x * 2 }
proc1.call(5)  # => 10

# lambda
lambda1 = lambda { |x| x * 2 }
lambda1.call(5)  # => 10

# lambda vs proc
# lambda: strict arity, returns from lambda
# proc: flexible arity, returns from enclosing method

# curry
add = ->(a, b) { a + b }
add5 = add.curry[5]
add5.call(3)  # => 8
```

### Closures

```ruby
# closure captures variables
def counter
  count = 0
  -> { count += 1; count }
end

c = counter
c.call  # => 1
c.call  # => 2

# closure with binding
def make_multiplier(factor)
  ->(x) { x * factor }
end

double = make_multiplier(2)
triple = make_multiplier(3)
double.call(5)  # => 10
triple.call(5)  # => 15
```

### Lazy Enumerators

```ruby
# lazy evaluation
(1..Float::INFINITY).lazy
  .map { |x| x * 2 }
  .select { |x| x > 10 }
  .take(5)
  .to_a
# => [12, 14, 16, 18, 20]

# lazy with files
File.foreach("file.txt").lazy
  .map { |line| line.strip }
  .select { |line| line.include?("error") }
  .take(10)
```

### Fibers

```ruby
# generator pattern
def generator
  Fiber.new do
    i = 0
    loop do
      Fiber.yield i
      i += 1
    end
  end
end

# cooperative multitasking
fiber1 = Fiber.new { 3.times { |i| puts "F1: #{i}"; Fiber.yield } }
fiber2 = Fiber.new { 3.times { |i| puts "F2: #{i}"; Fiber.yield } }
3.times { fiber1.resume; fiber2.resume }
```

## Capstone: Data Processing Pipeline

```ruby
# data processing pipeline with all phase 2 concepts
class DataPipeline
  def initialize(data)
    @data = data
  end

  def process(&block)
    @data.each(&block)
  end

  def transform(&block)
    @data = @data.map(&block)
    self
  end

  def filter(&block)
    @data = @data.select(&block)
    self
  end

  def group_by(&block)
    @data.group_by(&block)
  end

  def reduce(&block)
    @data.reduce(&block)
  end

  def lazy_transform(&block)
    @data = @data.lazy.map(&block)
    self
  end

  def take(n)
    @data = @data.take(n)
    self
  end

  def to_a
    @data.to_a
  end
end

# usage
data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
result = DataPipeline.new(data)
  .transform { |x| x * 2 }
  .filter { |x| x > 10 }
  .lazy_transform { |x| x + 1 }
  .take(5)
  .to_a
# => [11, 13, 15, 17, 19]
```

## کد این جلسه

`code/main.rb` — دمو مرور فاز ۲.
