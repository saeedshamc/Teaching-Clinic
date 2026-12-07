# جلسه ۲۷ — map/select/reject/reduce الگوها

## اهداف یادگیری
- map/collect در عمق
- select/find_all/reject/filter_map
- reduce/inject در الگوهای مختلف
- هر کدام در چه زمانی استفاده شود
- Performance considerations
- Practical patterns

## map/collect

```ruby
# basic map
[1, 2, 3].map { |x| x * 2 }  # => [2, 4, 6]

# map with index
["a", "b", "c"].map.with_index { |item, i| "#{i}: #{item}" }
# => ["0: a", "1: b", "2: c"]

# map with multiple collections
[1, 2, 3].zip(["a", "b", "c"]).map { |num, letter| "#{letter}#{num}" }
# => ["a1", "b2", "c3"]

# map returning hash
[1, 2, 3].map { |x| { value: x, doubled: x * 2 } }
# => [{value: 1, doubled: 2}, ...]

# map with symbol proc
["hello", "world"].map(&:upcase)  # => ["HELLO", "WORLD"]
[1, 2, 3].map(&:to_s)             # => ["1", "2", "3"]

# map with method object
users = [{name: "Alice"}, {name: "Bob"}]
users.map { |u| u[:name] }
users.map { |u| u[:name].upcase }
```

## select/find_all/reject

```ruby
# select — keep true
evens = [1, 2, 3, 4, 5].select { |x| x.even? }
# => [2, 4]

# reject — remove true
odds = [1, 2, 3, 4, 5].reject { |x| x.even? }
# => [1, 3, 5]

# select with index
["a", "b", "c", "d"].select.with_index { |item, i| i.even? }
# => ["a", "c"]

# select with multiple conditions
users.select { |u| u[:age] > 18 && u[:active] }

# reject vs select negation
# select { |x| !x.even? } == reject { |x| x.even? }

# filter_map — map + select (Ruby 2.7+)
[1, 2, 3, 4, 5].filter_map { |x| x * 2 if x.even? }
# => [4, 8] (only even, doubled)

# grep — select by pattern
[1, "two", 3, "four"].grep(Integer)  # => [1, 3]
["hello", "world", "ruby"].grep(/o/)  # => ["hello", "world"]
```

## reduce/inject

```ruby
# basic reduce
[1, 2, 3, 4, 5].reduce(:+)  # => 15
[1, 2, 3, 4, 5].inject(:+)  # => 15 (same)

# reduce with initial value
[1, 2, 3].reduce(10) { |acc, x| acc + x }  # => 16
[1, 2, 3].inject(10, :+)                   # => 16

# reduce with custom block
words = ["hello", "world", "ruby"]
result = words.reduce("") { |acc, word| acc + word + " " }
# => "hello world ruby "

# reduce to hash
users = [{name: "Alice", age: 30}, {name: "Bob", age: 25}]
ages = users.reduce({}) { |hash, user| hash[user[:name]] = user[:age]; hash }
# => {"Alice"=>30, "Bob"=>25}

# reduce with symbol proc
[1, 2, 3].reduce(0, :+)  # => 6
[1, 2, 3].reduce(:*)     # => 6

# reduce for max/min
[3, 1, 4, 1, 5].reduce { |max, x| x > max ? x : max }  # => 5
```

## Practical Patterns

### Transform + Filter

```ruby
# map + select
evens_doubled = [1, 2, 3, 4, 5]
  .select(&:even?)
  .map { |x| x * 2 }
# => [4, 8]

# or use filter_map
[1, 2, 3, 4, 5].filter_map { |x| x * 2 if x.even? }
# => [4, 8]

# or use each_with_object
evens_doubled = [1, 2, 3, 4, 5].each_with_object([]) do |x, acc|
  doubled = x * 2
  acc << doubled if x.even?
end
```

### Group + Transform

```ruby
# group_by + map
users = [
  {name: "Alice", dept: "Eng"},
  {name: "Bob", dept: "Sales"},
  {name: "Charlie", dept: "Eng"}
]

grouped = users.group_by { |u| u[:dept] }
# => {"Eng"=>[{name: "Alice",...}, {name: "Charlie",...}], "Sales"=>[...]}

# transform each group
grouped.transform_values { |group| group.map { |u| u[:name] } }
# => {"Eng"=>["Alice", "Charlie"], "Sales"=>["Bob"]}
```

### Reduce for Aggregation

```ruby
# sum by category
sales = [
  {product: "A", amount: 100},
  {product: "B", amount: 200},
  {product: "A", amount: 150}
]

total_by_product = sales.reduce(Hash.new(0)) do |hash, sale|
  hash[sale[:product]] += sale[:amount]
  hash
end
# => {"A"=>250, "B"=>200}

# average
total = sales.reduce(0) { |sum, sale| sum + sale[:amount] }
count = sales.size
average = total.to_f / count
```

## Performance Tips

```ruby
# use filter_map instead of select + map
# bad
result = array.select { |x| x > 0 }.map { |x| x * 2 }

# good
result = array.filter_map { |x| x * 2 if x > 0 }

# use each_with_object for complex accumulation
def complex_transform(array)
  array.each_with_object([]) do |x, acc|
    # complex logic
    acc << transform(x) if condition?(x)
  end
end

# use lazy for large data
array.lazy.select(&:even?).map { |x| x * 2 }.first(10)

# use symbol proc for simple transformations
array.map(&:upcase)
array.select(&:even?)
array.reject(&:nil?)
```

## کد این جلسه

`code/main.rb` — دمو enum patterns.
