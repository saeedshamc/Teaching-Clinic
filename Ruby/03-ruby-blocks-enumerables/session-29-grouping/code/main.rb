# جلسه ۲۹ — Grouping Methods Demo
puts "=== Grouping Methods ==="

# group_by
puts "\n--- group_by ---"
puts "group_by even: #{[1, 2, 3, 4, 5].group_by(&:even?).inspect}"
puts "group_by length: #{["a", "bb", "ccc", "dd"].group_by(&:length).inspect}"

users = [
  {name: "Alice", dept: "Eng", salary: 100000},
  {name: "Bob", dept: "Sales", salary: 80000},
  {name: "Charlie", dept: "Eng", salary: 120000},
  {name: "Diana", dept: "HR", salary: 90000}
]

grouped = users.group_by { |u| u[:dept] }
puts "group_by dept: #{grouped.keys.inspect}"
puts "  Eng: #{grouped["Eng"].map { |u| u[:name] }.inspect}"
puts "  Sales: #{grouped["Sales"].map { |u| u[:name] }.inspect}"
puts "  HR: #{grouped["HR"].map { |u| u[:name] }.inspect}"

# transform_values
puts "\n--- transform_values ---"
names_by_dept = grouped.transform_values { |group| group.map { |u| u[:name] } }
puts "names_by_dept: #{names_by_dept.inspect}"

# partition
puts "\n--- partition ---"
evens, odds = [1, 2, 3, 4, 5].partition(&:even?)
puts "Evens: #{evens.inspect}"
puts "Odds: #{odds.inspect}"

active_users = [
  {name: "Alice", active: true},
  {name: "Bob", active: false},
  {name: "Charlie", active: true}
]
active, inactive = active_users.partition { |u| u[:active] }
puts "Active: #{active.map { |u| u[:name] }.inspect}"
puts "Inactive: #{inactive.map { |u| u[:name] }.inspect}"

# chunk_while
puts "\n--- chunk_while ---"
data = [1, 3, 5, 2, 4, 6, 8, 7, 9]
puts "chunk_while (diff==2): #{data.chunk_while { |a, b| b - a == 2 }.to_a.inspect}"

words = ["apple", "apricot", "banana", "blueberry", "cherry"]
puts "chunk_while (same first letter): #{words.chunk_while { |a, b| a[0] == b[0] }.to_a.inspect}"

# slice_when
puts "\n--- slice_when ---"
data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
puts "slice_when (diff==1): #{data.slice_when { |a, b| b - a == 1 }.to_a.inspect}"

text = "Hello World This is a test"
words = text.split
groups = words.slice_when { |a, b| a.length != b.length }.to_a
puts "slice_when (different length): #{groups.inspect}"

# tally
puts "\n--- tally ---"
puts "tally: #{[1, 2, 2, 3, 3, 3].tally.inspect}"
puts "tally strings: #{["a", "b", "a", "c", "b", "a"].tally.inspect}"
puts "tally by length: #{["hello", "world", "ruby", "hello"].map(&:length).tally.inspect}"

# Frequency analysis
puts "\n--- Frequency Analysis ---"
text = "the quick brown fox jumps over the lazy dog the fox"
words = text.split
tally = words.tally
puts "Word frequencies:"
tally.sort_by { |word, count| -count }.each do |word, count|
  puts "  #{word}: #{count}"
end

# Practical patterns
puts "\n--- Practical Patterns ---"
# Group users by department
grouped = users.group_by { |u| u[:dept] }
puts "Users by department:"
grouped.each do |dept, members|
  puts "  #{dept}: #{members.map { |u| u[:name] }.join(", ")}"
end

# Group consecutive items
temperatures = [20, 21, 22, 25, 26, 27, 30, 31, 32]
groups = temperatures.chunk_while { |a, b| (a / 10) == (b / 10) }.to_a
puts "\nTemperature groups: #{groups.inspect}"

puts "\nSESSION29-OK"
