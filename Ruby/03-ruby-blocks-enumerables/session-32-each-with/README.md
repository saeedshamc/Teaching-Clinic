# جلسه ۳۲ — each_with_index و each_with_object

## اهداف یادگیری
- each_with_index برای iteration با index
- each_with_object برای accumulation
- هر کدام در چه زمانی استفاده شود
- Performance considerations
- Practical patterns

## each_with_index

```ruby
# basic each_with_index
["a", "b", "c"].each_with_index do |item, index|
  puts "#{index}: #{item}"
end
# => 0: a
#    1: b
#    2: c

# each_with_index returns enumerator if no block
enum = [1, 2, 3].each_with_index
puts enum.next.inspect  # => [1, 0]
puts enum.next.inspect  # => [2, 1]

# each_with_index with map
result = ["a", "b", "c"].each_with_index.map do |item, i|
  "#{i}: #{item}"
end
# => ["0: a", "1: b", "2: c"]

# each_with_index for finding index
index = nil
["a", "b", "c"].each_with_index do |item, i|
  index = i if item == "b"
end
puts index  # => 1

# each_with_index for modifying array
arr = [1, 2, 3, 4, 5]
arr.each_with_index do |item, i|
  arr[i] = item * 2
end
# arr => [2, 4, 6, 8, 10]
```

## each_with_object

```ruby
# basic each_with_object — accumulate into object
evens = [1, 2, 3, 4, 5].each_with_object([]) do |x, acc|
  acc << x if x.even?
end
# => [2, 4]

# each_with_object with hash
counts = [1, 2, 2, 3, 3, 3].each_with_object(Hash.new(0)) do |x, hash|
  hash[x] += 1
end
# => {1=>1, 2=>2, 3=>3}

# each_with_object for complex accumulation
stats = [1, 2, 3, 4, 5].each_with_object({sum: 0, count: 0, max: 0}) do |x, acc|
  acc[:sum] += x
  acc[:count] += 1
  acc[:max] = x if x > acc[:max]
end
# => {sum: 15, count: 5, max: 5}

# each_with_object returns the object
result = [1, 2, 3].each_with_object([]) { |x, acc| acc << x * 2 }
# => [2, 4, 6]
```

## each_with_index vs each_with_object

```ruby
# each_with_index — for index-based operations
["a", "b", "c"].each_with_index do |item, i|
  puts "#{i}: #{item}"
end

# each_with_object — for accumulation
[1, 2, 3, 4, 5].each_with_object([]) do |x, acc|
  acc << x * 2 if x.even?
end

# each_with_object is more efficient than map + inject
# bad
evens = [1, 2, 3, 4, 5].map { |x| x * 2 }.select(&:even?)

# good
evens = [1, 2, 3, 4, 5].each_with_object([]) do |x, acc|
  doubled = x * 2
  acc << doubled if doubled.even?
end
```

## Practical Patterns

### Building Hash from Array

```ruby
# each_with_object for building hash
users = [
  {name: "Alice", age: 30},
  {name: "Bob", age: 25},
  {name: "Charlie", age: 35}
]

name_to_age = users.each_with_object({}) do |user, hash|
  hash[user[:name]] = user[:age]
end
# => {"Alice"=>30, "Bob"=>25, "Charlie"=>35}
```

### Grouping with Index

```ruby
# group items by index parity
result = [1, 2, 3, 4, 5].each_with_index.each_with_object({even: [], odd: []}) do |(item, i), acc|
  if i.even?
    acc[:even] << item
  else
    acc[:odd] << item
  end
end
# => {even: [1, 3, 5], odd: [2, 4]}
```

### Complex Transformation

```ruby
# transform array with index-based logic
result = [1, 2, 3, 4, 5].each_with_object([]) do |x, acc|
  if x.even?
    acc << x * 2
  else
    acc << x
  end
end
# => [1, 4, 3, 8, 5]
```

## Performance Tips

```ruby
# each_with_object is O(n) — efficient for accumulation
# each_with_index is O(n) — efficient for index operations

# prefer each_with_object over map + inject
def sum_with_object(array)
  array.each_with_object(0) do |x, sum|
    sum + x
  end
end

# or use inject for simple cases
array.inject(:+)

# each_with_index returns enumerator — can be lazy
(1..Float::INFINITY).each_with_index.lazy.map { |x, i| x * i }.first(5)
```

## کد این جلسه

`code/main.rb` — دمو each_with_index و each_with_object.
