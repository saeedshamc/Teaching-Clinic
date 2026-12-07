# جلسه ۹ — Ranges

## اهداف یادگیری
- Inclusive vs Exclusive ranges
- Range methods
- Range iteration
- Range comparison
- Beginless/Endless ranges
- Practical use cases

## Inclusive vs Exclusive

```ruby
# inclusive (includes end)
(1..5)    # => 1, 2, 3, 4, 5
('a'..'e') # => a, b, c, d, e

# exclusive (excludes end)
(1...5)   # => 1, 2, 3, 4
('a'...'e') # => a, b, c, d
```

## Range Methods

```ruby
range = (1..10)

range.first      # => 1
range.last       # => 10
range.begin      # => 1 (alias for first)
range.end        # => 10
range.size       # => 10
range.step(2)    # => enumerator yielding 1, 3, 5, 7, 9
range.include?(5)  # => true
range.cover?(5)    # => true
range.each { |x| puts x }
range.map { |x| x * 2 }
range.to_a       # => [1, 2, ..., 10]
range.to_a       # => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

## Range Iteration

```ruby
# each
(1..5).each { |x| puts x }

# step
(1..10).step(2) { |x| puts x }  # 1, 3, 5, 7, 9
(1..10).step(3) { |x| puts x }  # 1, 4, 7, 10

# map
(1..5).map { |x| x * x }  # => [1, 4, 9, 16, 25]

# select
(1..10).select { |x| x.even? }  # => [2, 4, 6, 8, 10]
```

## Range Comparison

```ruby
r1 = (1..5)
r2 = (1..5)
r3 = (1..10)
r4 = (2..5)

r1 == r2    # => true
r1 == r3    # => false
r1.eql?(r2) # => true
r1.eql?(r3) # => false

# min/max
r1.min  # => 1
r1.max  # => 5
```

## Beginless and Endless Ranges

```ruby
# beginless (Ruby 2.7+)
(..5)      # => ...5
(..5).to_a # => error (infinite)
(..5).first(3)  # => [nil, nil, nil]? Actually raises for beginless

# endless (Ruby 2.6+)
(5..)      # => 5...
(5..).first(5)  # => [5, 6, 7, 8, 9]
(5..).take(3)   # => [5, 6, 7]
(5..).lazy.map { |x| x * 2 }.first(3)  # => [10, 12, 14]

# range in case/when
age = 25
case age
when ..17 then puts "Child"
when 18..64 then puts "Adult"
when 65.. then puts "Senior"
end
```

## Range as Case/When

```ruby
def grade(score)
  case score
  when 90..100 then "A"
  when 80...90 then "B"
  when 70...80 then "C"
  when 60...70 then "D"
  else "F"
  end
end

puts grade(95)  # => A
puts grade(85)  # => B
puts grade(75)  # => C
puts grade(65)  # => D
puts grade(55)  # => F
```

## String Ranges

```ruby
('a'..'e').to_a       # => ["a", "b", "c", "d", "e"]
('A'..'Z').to_a       # => ["A", "B", ..., "Z"]
('a'..'z').step(2)    # => enumerator
```

## Float Ranges

```ruby
(1.0..2.0).step(0.1).first(5)  # => [1.0, 1.1, 1.2, 1.3, 1.4]
(0.0..1.0).step(0.25).to_a     # => [0.0, 0.25, 0.5, 0.75, 1.0]
```

## Practical Use Cases

```ruby
# pagination
page = 3
per_page = 10
offset = (page - 1) * per_page
items = (offset...(offset + per_page))

# array slicing
arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
arr[2..5]   # => [3, 4, 5, 6]
arr[2...5]  # => [3, 4, 5]

# string slicing
str = "Hello World"
str[0..4]   # => "Hello"
str[6..-1]  # => "World"
str[-5..-1] # => "World"

# array access with range
arr[1..3] = ["a", "b", "c"]
```

## Performance

```ruby
# ranges are lazy for endless/beginless
# but eager for finite ranges

# bad for large ranges
(1..1_000_000).to_a  # creates huge array

# good — use lazy
(1..Float::INFINITY).lazy.map { |x| x * 2 }.first(10)

# or each with break
(1..Float::INFINITY).each do |x|
  puts x
  break if x > 10
end
```

## کد این جلسه

`code/main.rb` — دمو ranges.
