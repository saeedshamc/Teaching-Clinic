# جلسه ۶۶ — Enumerable پیشرفته

## اهداف یادگیری
- sort_by، min_by، max_by، minmax_by
- group_by، partition، chunk_while
- tally، index_by (via `each_with_object`)، slice_when
- each_with_index، each_with_object
- flat_map، filter_map
- Practical patterns

## sort_by و min/max_by

```ruby
users = [
  { name: "John", age: 30, salary: 5000 },
  { name: "Mary", age: 25, salary: 6000 },
  { name: "Bob", age: 35, salary: 4500 }
]

# sort_by — sort by key
puts users.sort_by { |u| u[:age] }.map { |u| u[:name] }
# => ["Mary", "John", "Bob"]

puts users.sort_by { |u| -u[:salary] }.map { |u| u[:name] }
# => ["Mary", "John", "Bob"] (descending by salary)

# min_by / max_by
puts users.min_by { |u| u[:age] }[:name]   # => "Mary"
puts users.max_by { |u| u[:salary] }[:name] # => "Mary"

# minmax_by — returns [min, max]
min_user, max_user = users.minmax_by { |u| u[:age] }
puts "Youngest: #{min_user[:name]}, Oldest: #{max_user[:name]}"

# sort_by with multiple keys
puts users.sort_by { |u| [u[:age], -u[:salary]] }.map { |u| u[:name] }
```

## group_by و partition

```ruby
users = [
  { name: "John", department: "Engineering", salary: 5000 },
  { name: "Mary", department: "Marketing", salary: 6000 },
  { name: "Bob", department: "Engineering", salary: 4500 },
  { name: "Alice", department: "Marketing", salary: 5500 }
]

# group_by — group elements by key
groups = users.group_by { |u| u[:department] }
puts groups.keys  # => ["Engineering", "Marketing"]
puts groups["Engineering"].map { |u| u[:name] }  # => ["John", "Bob"]

# partition — split into two groups
even, odd = (1..10).partition { |n| n.even? }
puts "Even: #{even.inspect}"  # => [2, 4, 6, 8, 10]
puts "Odd: #{odd.inspect}"    # => [1, 3, 5, 7, 9]

# partition with complex condition
adults, minors = users.partition { |u| u[:age] >= 18 }
puts "Adults: #{adults.size}, Minors: #{minors.size}"
```

## tally و index_by

```ruby
# tally — count occurrences
words = %w[apple banana apple cherry banana apple]
puts words.tally  # => {"apple"=>3, "banana"=>2, "cherry"=>1}

# tally with block
titles = ["Mr", "Mrs", "Mr", "Dr", "Mrs"]
puts titles.tally  # => {"Mr"=>2, "Mrs"=>2, "Dr"=>1}

# index_by — no stdlib index_by; use each_with_object
users = [
  { id: 1, name: "John" },
  { id: 2, name: "Mary" },
  { id: 3, name: "Bob" }
]

by_id = users.each_with_object({}) { |u, h| h[u[:id]] = u }
puts by_id[1][:name]  # => "John"
puts by_id[2][:name]  # => "Mary"

# last one wins for duplicate keys
domains = %w[google.com example.com test.org]
by_domain = domains.each_with_object({}) { |d, h| h[d.split(".").last] = d }
puts by_domain["com"]  # => "example.com"
```

## chunk_while و slice_when

```ruby
# chunk_while — group consecutive elements
numbers = [1, 2, 3, 10, 11, 12, 20, 21, 22]

chunks = numbers.chunk_while { |a, b| b - a == 1 }.to_a
puts chunks.inspect
# => [[1, 2, 3], [10, 11, 12], [20, 21, 22]]

# slice_when — split when condition true
words = %w[a b c x y z p q r]

slices = words.slice_when { |a, b| a =~ /x/ && b =~ /y/ }.to_a
puts slices.inspect

# slice_when with index
numbers = [1, 2, 3, 10, 11, 12, 20, 21, 22]
slices = numbers.slice_when { |a, b| b - a > 1 }.to_a
puts slices.inspect
# => [[1, 2, 3], [10, 11, 12], [20, 21, 22]]
```

## each_with_index و each_with_object

```ruby
# each_with_index
users = ["John", "Mary", "Bob"]

users.each_with_index do |name, index|
  puts "#{index + 1}. #{name}"
end
# => 1. John
# => 2. Mary
# => 3. Bob

# each_with_object — build object while iterating
users = ["John", "Mary", "Bob"]
lengths = users.each_with_object({}) do |name, hash|
  hash[name] = name.length
end
puts lengths  # => {"John"=>4, "Mary"=>4, "Bob"=>3}

# each_with_object with array
pairs = [[:a, 1], [:b, 2], [:c, 3]]
hash = pairs.each_with_object({}) do |(key, value), h|
  h[key] = value
end
puts hash  # => {"a"=>1, "b"=>2, "c"=>3}
```

## flat_map و filter_map

```ruby
# flat_map — map and flatten one level
users = [
  { name: "John", tags: ["ruby", "dev"] },
  { name: "Mary", tags: ["lua", "game"] },
  { name: "Bob", tags: ["python"] }
]

all_tags = users.flat_map { |u| u[:tags] }
puts all_tags  # => ["ruby", "dev", "lua", "game", "python"]

# flat_map with complex transformation
matrix = [[1, 2], [3, 4], [5, 6]]
flat = matrix.flat_map { |row| row.map { |n| n * 2 } }
puts flat  # => [2, 4, 6, 8, 10, 12]

# filter_map — map and select non-nil/false
numbers = [1, 2, 3, 4, 5, 6]
even_doubled = numbers.filter_map do |n|
  n * 2 if n.even?
end
puts even_doubled  # => [4, 8, 12]

# filter_map with complex logic
users = [
  { name: "John", age: 30, active: true },
  { name: "Mary", age: 25, active: false },
  { name: "Bob", age: 35, active: true }
]

active_names = users.filter_map do |u|
  u[:name].upcase if u[:active]
end
puts active_names  # => ["JOHN", "BOB"]
```

## Practical Patterns

### Frequency Analysis

```ruby
text = "the quick brown fox jumps over the lazy dog the fox"
words = text.downcase.scan(/\w+/)
freq = words.tally.sort_by { |_, count| -count }
puts freq.first(3)  # => [["the", 3], ["fox", 2], ["quick", 1]]
```

### Grouping and Aggregation

```ruby
orders = [
  { customer: "John", product: "Laptop", amount: 1200 },
  { customer: "Mary", product: "Phone", amount: 800 },
  { customer: "John", product: "Mouse", amount: 50 },
  { customer: "Bob", product: "Keyboard", amount: 100 }
]

# group by customer and sum
by_customer = orders.group_by { |o| o[:customer] }
by_customer.each do |customer, customer_orders|
  total = customer_orders.sum { |o| o[:amount] }
  puts "#{customer}: $#{total}"
end
```

### Data Pipeline

```ruby
users = [
  { name: "John", age: 30, salary: 5000, active: true },
  { name: "Mary", age: 25, salary: 6000, active: false },
  { name: "Bob", age: 35, salary: 4500, active: true },
  { name: "Alice", age: 28, salary: 5500, active: true }
]

# pipeline: filter -> map -> sort -> reduce
result = users
  .select { |u| u[:active] }
  .map { |u| { name: u[:name], salary: u[:salary] } }
  .sort_by { |u| -u[:salary] }
  .first(2)

puts result
# => [{name: "Alice", salary: 5500}, {name: "John", salary: 5000}]
```

## کد این جلسه

`code/main.rb` — دمو Enumerable پیشرفته.
