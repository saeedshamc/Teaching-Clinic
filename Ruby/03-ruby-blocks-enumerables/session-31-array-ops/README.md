# جلسه ۳۱ — Array Operations: zip/flatten/compact/uniq/tally

## اهداف یادگیری
- zip برای ترکیب arrays
- flatten برای flatten کردن nested arrays
- compact برای حذف nil
- uniq برای حذف duplicates
- tally برای شمارش
- Practical array operations

## zip

```ruby
# basic zip
[1, 2, 3].zip(["a", "b", "c"])
# => [[1, "a"], [2, "b"], [3, "c"]]

# zip with multiple arrays
[1, 2, 3].zip(["a", "b", "c"], [:x, :y, :z])
# => [[1, "a", :x], [2, "b", :y], [3, "c", :z]]

# zip with different lengths
[1, 2, 3].zip(["a", "b"])
# => [[1, "a"], [2, "b"], [3, nil]]

# zip with block
[1, 2, 3].zip(["a", "b", "c"]) do |num, letter|
  puts "#{letter}#{num}"
end
# => a1
#    b2
#    c3

# zip for creating hashes
keys = [:name, :age, :city]
values = ["Alice", 30, "Tehran"]
hash = keys.zip(values).to_h
# => {name: "Alice", age: 30, city: "Tehran"}

# zip for pairing data
names = ["Alice", "Bob", "Charlie"]
ages = [30, 25, 35]
users = names.zip(ages).map { |name, age| {name: name, age: age} }
# => [{name: "Alice", age: 30}, ...]
```

## flatten

```ruby
# basic flatten
[1, [2, 3], [4, [5, 6]]].flatten
# => [1, 2, 3, 4, 5, 6]

# flatten with depth
[1, [2, 3], [4, [5, 6]]].flatten(1)
# => [1, 2, 3, 4, [5, 6]]

[1, [2, 3], [4, [5, 6]]].flatten(2)
# => [1, 2, 3, 4, 5, 6]

# flatten! — modifies in place
arr = [1, [2, 3], [4, [5, 6]]]
arr.flatten!
# arr => [1, 2, 3, 4, 5, 6]

# flatten for nested data
matrix = [[1, 2], [3, 4], [5, 6]]
matrix.flatten
# => [1, 2, 3, 4, 5, 6]

# flatten for deeply nested
nested = [1, [2, [3, [4, [5]]]]]
nested.flatten
# => [1, 2, 3, 4, 5]
```

## compact

```ruby
# basic compact — remove nil
[1, nil, 2, nil, 3].compact
# => [1, 2, 3]

# compact! — modifies in place
arr = [1, nil, 2, nil, 3]
arr.compact!
# arr => [1, 2, 3]

# compact for cleaning data
user_input = ["Alice", nil, "Bob", nil, "Charlie"]
user_input.compact
# => ["Alice", "Bob", "Charlie"]

# compact for removing false? No! compact only removes nil
[1, false, 2, nil, 3].compact
# => [1, false, 2, 3] (false is kept!)

# to remove both nil and false
[1, false, 2, nil, 3].reject { |x| x.nil? || x == false }
# => [1, 2, 3]
```

## uniq

```ruby
# basic uniq — remove duplicates
[1, 2, 2, 3, 3, 3].uniq
# => [1, 2, 3]

# uniq! — modifies in place
arr = [1, 2, 2, 3, 3, 3]
arr.uniq!
# arr => [1, 2, 3]

# uniq with block — remove duplicates by block result
["a", "bb", "ccc", "dd", "e"].uniq { |s| s.length }
# => ["a", "bb", "ccc"] (keeps first of each length)

# uniq for objects
users = [
  {id: 1, name: "Alice"},
  {id: 2, name: "Bob"},
  {id: 1, name: "Alice"}  # duplicate id
]
users.uniq { |u| u[:id] }
# => [{id: 1, name: "Alice"}, {id: 2, name: "Bob"}]

# uniq for case-insensitive strings
["Alice", "alice", "BOB", "bob"].uniq(&:downcase)
# => ["Alice", "BOB"]
```

## tally

```ruby
# tally — count occurrences
[1, 2, 2, 3, 3, 3].tally
# => {1=>1, 2=>2, 3=>3}

["a", "b", "a", "c", "b", "a"].tally
# => {"a"=>3, "b"=>2, "c"=>1}

# tally with map for custom keys
["hello", "world", "ruby", "hello"].map(&:length).tally
# => {5=>3, 4=>1}

# tally for frequency analysis
text = "the quick brown fox jumps over the lazy dog"
words = text.split
words.tally
# => {"the"=>2, "quick"=>1, "brown"=>1, ...}

# tally for sorting by frequency
word_freq = words.tally
most_common = word_freq.max_by { |word, count| count }
# => ["the", 2]
```

## Practical Array Operations

### Pairing Data

```ruby
# zip for pairing
names = ["Alice", "Bob", "Charlie"]
ages = [30, 25, 35]
users = names.zip(ages).map { |name, age| {name: name, age: age} }
# => [{name: "Alice", age: 30}, ...]

# or use each_with_index
users = names.each_with_index.map { |name, i| {name: name, age: ages[i]} }
```

### Cleaning Data

```ruby
# compact for removing nils
data = [1, nil, 2, nil, 3]
clean = data.compact
# => [1, 2, 3]

# uniq for removing duplicates
unique = data.uniq
# => [1, 2, 3]

# combine compact and uniq
clean_unique = data.compact.uniq
# => [1, 2, 3]
```

### Flattening Nested Data

```ruby
# flatten for nested arrays
nested = [[1, 2], [3, 4], [5, 6]]
flat = nested.flatten
# => [1, 2, 3, 4, 5, 6]

# flatten with depth for partial flattening
deeply_nested = [1, [2, 3], [4, [5, 6]]]
flat = deeply_nested.flatten(1)
# => [1, 2, 3, 4, [5, 6]]
```

## Performance Tips

```ruby
# flatten can be slow for deeply nested arrays
# for large datasets, consider iterative flattening

def iterative_flatten(array, depth = nil)
  result = []
  array.each do |item|
    if item.is_a?(Array) && (depth.nil? || depth > 0)
      result.concat(iterative_flatten(item, depth ? depth - 1 : nil))
    else
      result << item
    end
  end
  result
end

# uniq uses hash internally — O(n) time
# compact is O(n) time
# zip is O(n) time
```

## کد این جلسه

`code/main.rb` — دمو array operations.
