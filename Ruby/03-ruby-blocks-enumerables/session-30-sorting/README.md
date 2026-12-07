# جلسه ۳۰ — Sorting Methods: sort_by/min_by/max_by

## اهداف یادگیری
- sort و sort_by
- min_by و max_by
- minmax_by
- sort با index tracking
- Custom comparators
- Performance considerations

## sort و sort_by

```ruby
# basic sort
[3, 1, 4, 1, 5, 9, 2, 6].sort  # => [1, 1, 2, 3, 4, 5, 6, 9]

# sort with block
["banana", "apple", "cherry"].sort { |a, b| a.length <=> b.length }
# => ["apple", "banana", "cherry"]

# sort_by — sort by transformed value
["banana", "apple", "cherry"].sort_by { |word| word.length }
# => ["apple", "banana", "cherry"]

# sort_by with multiple criteria
users = [
  {name: "Alice", age: 30, salary: 100000},
  {name: "Bob", age: 25, salary: 80000},
  {name: "Charlie", age: 35, salary: 120000}
]

# sort by age
users.sort_by { |u| u[:age] }
# => [Bob(25), Alice(30), Charlie(35)]

# sort by salary descending
users.sort_by { |u| -u[:salary] }
# => [Charlie(120000), Alice(100000), Bob(80000)]

# sort by multiple criteria (age, then name)
users.sort_by { |u| [u[:age], u[:name]] }
# sorts by age first, then name within same age
```

## min_by و max_by

```ruby
# min_by — find minimum by transformed value
[3, 1, 4, 1, 5].min_by { |x| x }        # => 1
[3, 1, 4, 1, 5].min_by { |x| -x }       # => 5 (max via min_by -x)

# max_by — find maximum by transformed value
[3, 1, 4, 1, 5].max_by { |x| x }        # => 5
[3, 1, 4, 1, 5].max_by { |x| -x }       # => 1 (min via max_by -x)

# min_by with complex condition
users = [
  {name: "Alice", age: 30, salary: 100000},
  {name: "Bob", age: 25, salary: 80000},
  {name: "Charlie", age: 35, salary: 120000}
]

# youngest user
youngest = users.min_by { |u| u[:age] }
# => {name: "Bob", age: 25, ...}

# highest paid
highest_paid = users.max_by { |u| u[:salary] }
# => {name: "Charlie", salary: 120000, ...}

# min_by with multiple criteria
# find user with lowest salary, then youngest
lowest_paid = users.min_by { |u| [u[:salary], u[:age]] }
```

## minmax_by

```ruby
# minmax_by — find both min and max
min, max = [3, 1, 4, 1, 5].minmax_by { |x| x }
# min => 1, max => 5

# minmax — find min and max values
min, max = [3, 1, 4, 1, 5].minmax
# min => 1, max => 5

# minmax_by with complex condition
users = [
  {name: "Alice", age: 30},
  {name: "Bob", age: 25},
  {name: "Charlie", age: 35}
]

youngest, oldest = users.minmax_by { |u| u[:age] }
# youngest => Bob(25), oldest => Charlie(35)
```

## sort_with_index

```ruby
# sort_with_index در Ruby وجود ندارد!
# از each_with_index استفاده کنید
result = ["banana", "apple", "cherry"].each_with_index.to_a.sort { |a, b| a[0] <=> b[0] }
# => [["apple", 1], ["banana", 0], ["cherry", 2]]
```

## Custom Comparators

```ruby
# <=> operator for custom comparison
def compare_by_length(a, b)
  a.length <=> b.length
end

["banana", "apple", "cherry"].sort(&method(:compare_by_length))

# or use sort_by for simpler cases
["banana", "apple", "cherry"].sort_by(&:length)

# custom comparator class
class UserComparator
  include Comparable

  attr_reader :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end

  def <=>(other)
    age <=> other.age
  end
end

users = [
  UserComparator.new("Alice", 30),
  UserComparator.new("Bob", 25),
  UserComparator.new("Charlie", 35)
]
users.sort
```

## Performance Considerations

```ruby
# sort_by is faster than sort with block for complex transformations
# because it computes the key once per element

# bad — computes key multiple times
users.sort { |a, b| a[:age] <=> b[:age] }

# good — computes key once
users.sort_by { |u| u[:age] }

# for min_by/max_by, same principle
# bad
users.min { |a, b| a[:age] <=> b[:age] }

# good
users.min_by { |u| u[:age] }

# for large arrays, sort_by is significantly faster
```

## Practical Patterns

### Sort Users by Multiple Criteria

```ruby
users = [
  {name: "Alice", dept: "Eng", salary: 100000},
  {name: "Bob", dept: "Sales", salary: 80000},
  {name: "Charlie", dept: "Eng", salary: 120000},
  {name: "Diana", dept: "HR", salary: 90000}
]

# sort by department, then salary descending
sorted = users.sort_by { |u| [u[:dept], -u[:salary]] }
# => Eng(120000), Eng(100000), HR(90000), Sales(80000)
```

### Find Top N

```ruby
# find top 3 highest paid
top_3 = users.sort_by { |u| -u[:salary] }.first(3)
# or use max_by in loop (less efficient)

# find bottom 3 lowest paid
bottom_3 = users.sort_by { |u| u[:salary] }.first(3)
```

### Group and Sort

```ruby
# group by department, then sort within each group
users.group_by { |u| u[:dept] }.transform_values do |group|
  group.sort_by { |u| -u[:salary] }
end
```

## کد این جلسه

`code/main.rb` — دمو sorting methods.
