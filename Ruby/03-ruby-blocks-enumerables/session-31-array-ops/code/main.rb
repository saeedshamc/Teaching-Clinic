# جلسه ۳۱ — Array Operations Demo
puts "=== Array Operations ==="

# zip
puts "\n--- zip ---"
puts "zip: #{[1, 2, 3].zip(["a", "b", "c"]).inspect}"
puts "zip multiple: #{[1, 2, 3].zip(["a", "b", "c"], [:x, :y, :z]).inspect}"
puts "zip different lengths: #{[1, 2, 3].zip(["a", "b"]).inspect}"

[1, 2, 3].zip(["a", "b", "c"]) do |num, letter|
  puts "  #{letter}#{num}"
end

keys = [:name, :age, :city]
values = ["Alice", 30, "Tehran"]
hash = keys.zip(values).to_h
puts "keys.zip(values).to_h: #{hash.inspect}"

names = ["Alice", "Bob", "Charlie"]
ages = [30, 25, 35]
users = names.zip(ages).map { |name, age| {name: name, age: age} }
puts "users: #{users.inspect}"

# flatten
puts "\n--- flatten ---"
puts "flatten: #{[1, [2, 3], [4, [5, 6]]].flatten.inspect}"
puts "flatten(1): #{[1, [2, 3], [4, [5, 6]]].flatten(1).inspect}"
puts "flatten(2): #{[1, [2, 3], [4, [5, 6]]].flatten(2).inspect}"

arr = [1, [2, 3], [4, [5, 6]]]
arr.flatten!
puts "flatten!: #{arr.inspect}"

# compact
puts "\n--- compact ---"
puts "compact: #{[1, nil, 2, nil, 3].compact.inspect}"
puts "compact with false: #{[1, false, 2, nil, 3].compact.inspect}"
puts "reject nil and false: #{[1, false, 2, nil, 3].reject { |x| x.nil? || x == false }.inspect}"

# uniq
puts "\n--- uniq ---"
puts "uniq: #{[1, 2, 2, 3, 3, 3].uniq.inspect}"
puts "uniq with block: #{["a", "bb", "ccc", "dd", "e"].uniq { |s| s.length }.inspect}"

users_dup = [
  {id: 1, name: "Alice"},
  {id: 2, name: "Bob"},
  {id: 1, name: "Alice"}
]
puts "uniq by id: #{users_dup.uniq { |u| u[:id] }.inspect}"

puts "uniq downcase: #{["Alice", "alice", "BOB", "bob"].uniq(&:downcase).inspect}"

# tally
puts "\n--- tally ---"
puts "tally: #{[1, 2, 2, 3, 3, 3].tally.inspect}"
puts "tally strings: #{["a", "b", "a", "c", "b", "a"].tally.inspect}"
puts "tally by length: #{["hello", "world", "ruby", "hello"].map(&:length).tally.inspect}"

# Frequency analysis
puts "\n--- Frequency Analysis ---"
text = "the quick brown fox jumps over the lazy dog"
words = text.split
word_freq = words.tally
puts "Word frequencies:"
word_freq.sort_by { |word, count| -count }.each do |word, count|
  puts "  #{word}: #{count}"
end

# Practical patterns
puts "\n--- Practical Patterns ---"
# Pairing data
names = ["Alice", "Bob", "Charlie"]
ages = [30, 25, 35]
users = names.zip(ages).map { |name, age| {name: name, age: age} }
puts "Paired users: #{users.inspect}"

# Cleaning data
data = [1, nil, 2, nil, 3]
clean_unique = data.compact.uniq
puts "Clean unique: #{clean_unique.inspect}"

# Flattening nested data
nested = [[1, 2], [3, 4], [5, 6]]
flat = nested.flatten
puts "Flattened: #{flat.inspect}"

puts "\nSESSION31-OK"
