# جلسه ۲۹ — Grouping Methods: group_by/partition/chunk_while

## اهداف یادگیری
- group_by برای گروه‌بندی
- partition برای تقسیم به دو گروه
- chunk_while برای گروه‌بندی متوالی
- slice_when برای گروه‌بندی شرطی
- tally برای شمارش
- Practical grouping patterns

## group_by

```ruby
# basic group_by
[1, 2, 3, 4, 5].group_by(&:even?)
# => {false=>[1, 3, 5], true=>[2, 4]}

# group_by with symbol proc
["a", "bb", "ccc", "dd"].group_by(&:length)
# => {1=>["a"], 2=>["bb", "dd"], 3=>["ccc"]}

# group_by with complex condition
users = [
  {name: "Alice", dept: "Eng", salary: 100000},
  {name: "Bob", dept: "Sales", salary: 80000},
  {name: "Charlie", dept: "Eng", salary: 120000}
]

users.group_by { |u| u[:dept] }
# => {"Eng"=>[{...}, {...}], "Sales"=>[{...}]}

# group_by with multiple conditions
users.group_by { |u| "#{u[:dept]}-#{u[:salary] > 90000 ? 'high' : 'low'}" }
# => {"Eng-high"=>[...], "Eng-low"=>[...], "Sales-low"=>[...]}

# transform_values after group_by
grouped = users.group_by { |u| u[:dept] }
names_by_dept = grouped.transform_values { |group| group.map { |u| u[:name] } }
# => {"Eng"=>["Alice", "Charlie"], "Sales"=>["Bob"]}
```

## partition

```ruby
# partition — split into two arrays
evens, odds = [1, 2, 3, 4, 5].partition(&:even?)
# evens => [2, 4]
# odds => [1, 3, 5]

# partition with complex condition
users = [
  {name: "Alice", age: 30, active: true},
  {name: "Bob", age: 25, active: false},
  {name: "Charlie", age: 35, active: true}
]

active, inactive = users.partition { |u| u[:active] }
# active => [{name: "Alice",...}, {name: "Charlie",...}]
# inactive => [{name: "Bob",...}]

# partition returns array of two arrays
result = [1, 2, 3, 4, 5].partition(&:even?)
# => [[2, 4], [1, 3, 5]]
result[0]  # => [2, 4] (true group)
result[1]  # => [1, 3, 5] (false group)
```

## chunk_while

```ruby
# chunk_while — group consecutive elements
data = [1, 3, 5, 2, 4, 6, 8, 7, 9]

# group consecutive increasing
data.chunk_while { |a, b| b - a == 2 }.to_a
# => [[1, 3, 5], [2, 4, 6, 8], [7, 9]]

# group consecutive even
data.chunk_while { |a, b| a.even? && b.even? }.to_a
# => [[1, 3, 5], [2, 4, 6, 8], [7, 9]]

# chunk_while with custom logic
words = ["apple", "apricot", "banana", "blueberry", "cherry"]
words.chunk_while { |a, b| a[0] == b[0] }.to_a
# => [["apple", "apricot"], ["banana", "blueberry"], ["cherry"]]
```

## slice_when

```ruby
# slice_when — split into groups by condition
data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# split when difference > 1
data.slice_when { |a, b| b - a > 1 }.to_a
# => [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]] (no split)

# split when difference == 1
data.slice_when { |a, b| b - a == 1 }.to_a
# => [[1], [2], [3], [4], [5], [6], [7], [8], [9], [10]]

# split when value changes parity
data.slice_when { |a, b| a.even? != b.even? }.to_a
# => [[1], [2], [3], [4], [5], [6], [7], [8], [9], [10]]

# slice_when with complex logic
text = "Hello World This is a test"
words = text.split
groups = words.slice_when { |a, b| a.length != b.length }.to_a
# => [["Hello"], ["World"], ["This", "is"], ["a"], ["test"]]
```

## tally

```ruby
# tally — count occurrences
[1, 2, 2, 3, 3, 3].tally  # => {1=>1, 2=>2, 3=>3}
["a", "b", "a", "c", "b", "a"].tally  # => {"a"=>3, "b"=>2, "c"=>1}

# tally با map برای کلید سفارشی
# نکته: tally خودش block نمی‌گیرد!
["hello", "world", "ruby", "hello"].map(&:length).tally
# => {5=>3, 4=>1}

# tally for frequency analysis
text = "the quick brown fox jumps over the lazy dog"
words = text.split
tally = words.tally
puts "Most common: #{tally.max_by { |k, v| v }.inspect}"
```

## Practical Grouping Patterns

### Group Users by Department

```ruby
users = [
  {name: "Alice", dept: "Eng", salary: 100000},
  {name: "Bob", dept: "Sales", salary: 80000},
  {name: "Charlie", dept: "Eng", salary: 120000},
  {name: "Diana", dept: "HR", salary: 90000}
]

grouped = users.group_by { |u| u[:dept] }
# => {"Eng"=>[{...}, {...}], "Sales"=>[{...}], "HR"=>[{...}]}

grouped.each do |dept, members|
  puts "#{dept}: #{members.map { |u| u[:name] }.join(", ")}"
end
# => Eng: Alice, Charlie
#    Sales: Bob
#    HR: Diana
```

### Group Consecutive Items

```ruby
# group consecutive items by property
temperatures = [20, 21, 22, 25, 26, 27, 30, 31, 32]

# group by temperature range
groups = temperatures.chunk_while { |a, b| (a / 10) == (b / 10) }.to_a
# => [[20, 21, 22], [25, 26, 27], [30, 31, 32]]

# or use slice_when
groups = temperatures.slice_when { |a, b| (a / 10) != (b / 10) }.to_a
# => [[20, 21, 22], [25, 26, 27], [30, 31, 32]]
```

### Frequency Analysis

```ruby
# count word frequency
text = "the quick brown fox jumps over the lazy dog the fox"
words = text.split
tally = words.tally

puts "Word frequencies:"
tally.sort_by { |word, count| -count }.each do |word, count|
  puts "  #{word}: #{count}"
end
# => the: 2, fox: 2, quick: 1, brown: 1, ...
```

## Performance Tips

```ruby
# group_by creates hash — O(n) time, O(n) space
# partition creates two arrays — O(n) time, O(n) space
# chunk_while/slice_when iterate once — O(n) time

# for large datasets, consider streaming approaches
# but for most cases, these are efficient

# use symbol proc for simple conditions
arr.group_by(&:even?)
arr.partition(&:positive?)
```

## کد این جلسه

`code/main.rb` — دمو grouping methods.
