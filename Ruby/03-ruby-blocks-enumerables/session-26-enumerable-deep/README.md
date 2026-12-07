# جلسه ۲۶ — Enumerable module عمیق

## اهداف یادگیری
- Enumerable چیست و چرا مهم است
- include Enumerable
- Core enumerable methods در عمق
- Enumerator و enumerator methods
- Custom enumerable classes
- Performance considerations

## Enumerable چیست؟

Enumerable یک module است که iteration methods را به class می‌دهد. هر class که `each` را تعریف کند می‌تواند `include Enumerable` کند.

```ruby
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

range = MyRange.new(1, 10)
range.map { |x| x * 2 }      # => [2, 4, ..., 20]
range.select(&:even?)         # => [2, 4, 6, 8, 10]
range.sum                     # => 55
```

## Core Enumerable Methods

### Transformation

```ruby
# map/collect — transform each element
enum.map { |x| x * 2 }
enum.collect { |x| x * 2 }  # same

# flat_map — map + flatten
enum.flat_map { |x| [x, x * 2] }

# zip — combine with another enumerable
enum.zip(["a", "b", "c"])

# cycle — repeat infinitely
enum.cycle.first(6)

# chunk_while — group consecutive elements
enum.chunk_while { |a, b| b - a == 1 }

# slice_when — group by condition
enum.slice_when { |a, b| b - a != 1 }

# each_cons — groups of n consecutive elements
enum.each_cons(2).to_a

# each_slice — groups of n elements
enum.each_slice(3).to_a
```

### Filtering

```ruby
# select/find_all — filter true
enum.select { |x| x.even? }
enum.find_all { |x| x.even? }  # same

# reject — filter false
enum.reject { |x| x.even? }

# filter_map — map + select (Ruby 2.7+)
enum.filter_map { |x| x * 2 if x.even? }

# grep — select by pattern
enum.grep(/pattern/)
enum.grep(Integer)
enum.grep(1..10)

# grep_v — reject by pattern
enum.grep_v(/pattern/)
```

### Searching

```ruby
# find/detect — first match
enum.find { |x| x > 3 }
enum.detect { |x| x > 3 }  # same

# find_index — index of first match
enum.find_index { |x| x > 3 }

# count — count matches
enum.count { |x| x.even? }

# any? — at least one match
enum.any? { |x| x > 3 }

# all? — all match
enum.all? { |x| x > 0 }

# none? — none match
enum.none? { |x| x < 0 }

# include? — check membership
enum.include?(3)

# member? — alias for include?
enum.member?(3)
```

### Ordering

```ruby
# min/max — extremes
enum.min
enum.max
enum.min_by { |x| x.abs }
enum.max_by { |x| x.abs }
enum.minmax
enum.minmax_by { |x| x.abs }

# sort/sort_by — ordering
enum.sort
enum.sort_by { |x| -x }
enum.sort_by { |x| x.abs }

# first/last — get elements
enum.first
enum.first(3)
enum.last
enum.last(3)

# take/drop — get subset
enum.take(3)
enum.drop(3)
enum.take_while { |x| x < 5 }
enum.drop_while { |x| x < 5 }
```

### Grouping

```ruby
# group_by — group elements
enum.group_by { |x| x.even? }
enum.group_by(&:even?)

# partition — split into two arrays
evens, odds = enum.partition(&:even?)

# tally — count occurrences
enum.tally

# uniq — remove duplicates
enum.uniq

# compact — remove nils
enum.compact

# chunk — group consecutive elements by block result
enum.chunk { |x| x.even? }
```

### Reduction

```ruby
# inject/reduce — accumulate
enum.inject(:+)
enum.inject(0) { |sum, x| sum + x }
enum.reduce(:*)  # product

# each_with_object — accumulate into object
enum.each_with_object([]) do |x, acc|
  acc << x * 2
end

enum.each_with_object({}) do |x, hash|
  hash[x] = x * 2
end

# sum — sum elements
enum.sum
enum.sum(0) { |x| x * 2 }

# count — count elements
enum.count
enum.count { |x| x.even? }
```

### Iteration

```ruby
# each — iterate
enum.each { |x| puts x }

# each_with_index — iterate with index
enum.each_with_index { |x, i| puts "#{i}: #{x}" }

# each_with_object — iterate with object
enum.each_with_object([]) do |x, acc|
  acc << x * 2
end

# reverse_each — iterate in reverse
enum.reverse_each { |x| puts x }

# each_entry — iterate with entry objects
enum.each_entry { |x| puts x }
```

## Enumerator

```ruby
# methods without block return Enumerator
enum.map          # => Enumerator
enum.select       # => Enumerator
enum.each         # => Enumerator

# Enumerator methods
enum.each.next    # => first element
enum.each.next    # => second element
enum.each.peek    # => next element without consuming
enum.each.rewind  # => reset

# Enumerator::Lazy for lazy evaluation
(1..Float::INFINITY).lazy.map { |x| x * 2 }.first(5)

# Enumerator::Yielder for custom enumerators
Enumerator.new do |yielder|
  yielder << 1
  yielder << 2
  yielder << 3
end
```

## Custom Enumerable Classes

### Basic Custom Enumerable

```ruby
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

range = MyRange.new(1, 10)
puts range.map { |x| x * 2 }.inspect
puts range.select(&:even?).inspect
puts range.sum
```

### Custom Enumerable with Filtering

```ruby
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
puts evens.to_a.inspect
puts evens.count
```

### Custom Enumerable with State

```ruby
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
puts fib.to_a.inspect
puts fib.sum
puts fib.select(&:even?).inspect
```

## Performance Tips

```ruby
# use each_with_object instead of map + inject
def sum_with_object(array)
  array.each_with_object(0) do |x, sum|
    sum + x
  end
end

# or use inject
array.inject(:+)

# use lazy for large/infinite data
(1..Float::INFINITY).lazy.map { |x| x * 2 }.first(5)

# avoid creating intermediate arrays
# bad
enum.map { |x| x * 2 }.select { |x| x > 4 }

# good (lazy)
enum.lazy.map { |x| x * 2 }.select { |x| x > 4 }.force

# or use each_with_object
enum.each_with_object([]) do |x, acc|
  doubled = x * 2
  acc << doubled if doubled > 4
end
```

## کد این جلسه

`code/main.rb` — دمو Enumerable.
