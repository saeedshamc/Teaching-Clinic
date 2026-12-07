# جلسه ۷ — Arrays

## اهداف یادگیری
- ساخت و دسترسی به Array
- Array methods (map, select, reject, each)
- Array slicing و manipulation
- Array comparison و sorting
- Nested arrays و flatten
- Performance tips

## ساخت Array

```ruby
# literal
numbers = [1, 2, 3, 4, 5]
mixed = [1, "two", :three, [4, 5]]
empty = []

# Array.new
Array.new(5)          # => [nil, nil, nil, nil, nil]
Array.new(5, 0)       # => [0, 0, 0, 0, 0]
Array.new(3) { |i| i * i }  # => [0, 1, 4]

# range to array
(1..5).to_a           # => [1, 2, 3, 4, 5]
(1...5).to_a          # => [1, 2, 3, 4]
('a'..'e').to_a       # => ["a", "b", "c", "d", "e"]

# %w for word arrays
words = %w[hello world ruby]
```

## دسترسی و Manipulation

```ruby
arr = [10, 20, 30, 40, 50]

# access
arr[0]     # => 10
arr[-1]    # => 50
arr.first  # => 10
arr.last   # => 50
arr[1..3]  # => [20, 30, 40]
arr[1...3] # => [20, 30]

# modify
arr[0] = 99
arr << 60      # push
arr.push(70)
arr.unshift(0) # prepend
arr.pop        # remove last
arr.shift      # remove first
arr.delete(30)
arr.delete_at(1)
arr.delete_if { |x| x > 40 }
arr.reject! { |x| x < 20 }
arr.clear
```

## Iteration

```ruby
arr = [1, 2, 3, 4, 5]

# each
arr.each { |x| puts x }
arr.each_with_index { |x, i| puts "#{i}: #{x}" }

# map (transform)
squared = arr.map { |x| x * x }
# => [1, 4, 9, 16, 25]

# select (filter true)
evens = arr.select { |x| x.even? }
# => [2, 4]

# reject (filter false)
odds = arr.reject { |x| x.even? }
# => [1, 3, 5]

# find
first_even = arr.find { |x| x.even? }
# => 2

# find_index
index = arr.find_index { |x| x > 3 }
# => 3

# count
count = arr.count { |x| x > 3 }
# => 2

# any? / all? / none?
arr.any? { |x| x > 4 }    # => true
arr.all? { |x| x > 0 }    # => true
arr.none? { |x| x < 0 }   # => true
```

## Sorting

```ruby
arr = [3, 1, 4, 1, 5, 9, 2, 6]
arr.sort              # => [1, 1, 2, 3, 4, 5, 6, 9]
arr.sort.reverse      # => [9, 6, 5, 4, 3, 2, 1, 1]
arr.sort!             # modifies in place
arr.sort_by { |x| -x } # descending
arr.shuffle           # random order
arr.reverse           # reverse order
arr.rotate(2)         # rotate
```

## Array Operations

```ruby
arr1 = [1, 2, 3]
arr2 = [4, 5, 6]

arr1 + arr2        # => [1, 2, 3, 4, 5, 6]
arr1 - arr2        # => [1, 2, 3] (remove elements in arr2)
arr1 & arr2        # => intersection
arr1 | arr2        # => union
arr1 * 2           # => [1, 2, 3, 1, 2, 3]
arr1 << arr2       # nested array!
arr1.concat(arr2)  # flatten one level
arr1.push(*arr2)   # same as concat

# flatten
nested = [1, [2, 3], [4, [5, 6]]]
nested.flatten     # => [1, 2, 3, 4, 5, 6]
nested.flatten(1)  # => [1, 2, 3, 4, [5, 6]]

# compact
[1, nil, 2, nil, 3].compact  # => [1, 2, 3]

# uniq
[1, 2, 2, 3, 3, 3].uniq      # => [1, 2, 3]
[1, 2, 2, 3].uniq(&:even?)   # => [1, 2]

# include?
arr.include?(3)    # => true/false
arr.index(3)       # => index or nil
```

## Array Comparison

```ruby
a = [1, 2, 3]
b = [1, 2, 3]
c = [1, 2, 4]

a == b    # => true
a == c    # => false
a <=> b   # => 0
a <=> c   # => -1
```

## Performance Tips

```ruby
# avoid creating intermediate arrays
# bad
result = arr.map { |x| x * 2 }.select { |x| x > 4 }

# good (lazy evaluation)
result = arr.lazy.map { |x| x * 2 }.select { |x| x > 4 }.force

# or use each_with_object
result = arr.each_with_object([]) do |x, acc|
  doubled = x * 2
  acc << doubled if doubled > 4
end

# avoid << in loop for large arrays
# use Array.new with block for known size
result = Array.new(1000) { |i| i * i }
```

## Nested Arrays

```ruby
# matrix
matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
]

matrix[0][1]      # => 2
matrix[1]         # => [4, 5, 6]
matrix.transpose  # transpose rows/columns

# zip
[1, 2, 3].zip(["a", "b", "c"])  # => [[1, "a"], [2, "b"], [3, "c"]]
```

## کد این جلسه

`code/main.rb` — دمو arrays.
