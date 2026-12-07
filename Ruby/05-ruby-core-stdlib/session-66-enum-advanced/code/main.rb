# جلسه ۶۶ — Enumerable پیشرفته Demo
puts "=== Enumerable پیشرفته ==="

# sort_by و min/max_by
puts "\n--- sort_by و min/max_by ---"
users = [
  { name: "John", age: 30, salary: 5000 },
  { name: "Mary", age: 25, salary: 6000 },
  { name: "Bob", age: 35, salary: 4500 }
]

puts "sort by age: #{users.sort_by { |u| u[:age] }.map { |u| u[:name] }.inspect}"
puts "sort by -salary: #{users.sort_by { |u| -u[:salary] }.map { |u| u[:name] }.inspect}"
puts "min by age: #{users.min_by { |u| u[:age] }[:name]}"
puts "max by salary: #{users.max_by { |u| u[:salary] }[:name]}"

min_user, max_user = users.minmax_by { |u| u[:age] }
puts "youngest: #{min_user[:name]}, oldest: #{max_user[:name]}"
puts "sort by [age, -salary]: #{users.sort_by { |u| [u[:age], -u[:salary]] }.map { |u| u[:name] }.inspect}"

# group_by و partition
puts "\n--- group_by و partition ---"
users = [
  { name: "John", department: "Engineering", salary: 5000 },
  { name: "Mary", department: "Marketing", salary: 6000 },
  { name: "Bob", department: "Engineering", salary: 4500 },
  { name: "Alice", department: "Marketing", salary: 5500 }
]

groups = users.group_by { |u| u[:department] }
puts "groups: #{groups.keys.inspect}"
puts "Engineering: #{groups["Engineering"].map { |u| u[:name] }.inspect}"

even, odd = (1..10).partition { |n| n.even? }
puts "even: #{even.inspect}"
puts "odd: #{odd.inspect}"

# tally و index_by
puts "\n--- tally و index_by ---"
words = %w[apple banana apple cherry banana apple]
puts "tally: #{words.tally.inspect}"

titles = ["Mr", "Mrs", "Mr", "Dr", "Mrs"]
puts "titles tally: #{titles.tally.inspect}"

users = [
  { id: 1, name: "John" },
  { id: 2, name: "Mary" },
  { id: 3, name: "Bob" }
]

# index_by — stdlib has no index_by; use each_with_object
by_id = users.each_with_object({}) { |u, h| h[u[:id]] = u }
puts "by_id[1]: #{by_id[1][:name]}"
puts "by_id[2]: #{by_id[2][:name]}"

domains = %w[google.com example.com test.org]
by_domain = domains.each_with_object({}) { |d, h| h[d.split(".").last] = d }
puts "by_domain[com]: #{by_domain["com"]}"

# chunk_while و slice_when
puts "\n--- chunk_while و slice_when ---"
numbers = [1, 2, 3, 10, 11, 12, 20, 21, 22]
chunks = numbers.chunk_while { |a, b| b - a == 1 }.to_a
puts "chunks: #{chunks.inspect}"

slices = numbers.slice_when { |a, b| b - a > 1 }.to_a
puts "slices: #{slices.inspect}"

# each_with_index و each_with_object
puts "\n--- each_with_index و each_with_object ---"
users = ["John", "Mary", "Bob"]
users.each_with_index do |name, index|
  puts "  #{index + 1}. #{name}"
end

lengths = users.each_with_object({}) do |name, hash|
  hash[name] = name.length
end
puts "lengths: #{lengths.inspect}"

pairs = [[:a, 1], [:b, 2], [:c, 3]]
hash = pairs.each_with_object({}) do |(key, value), h|
  h[key] = value
end
puts "pairs hash: #{hash.inspect}"

# flat_map و filter_map
puts "\n--- flat_map و filter_map ---"
users = [
  { name: "John", tags: ["ruby", "dev"] },
  { name: "Mary", tags: ["lua", "game"] },
  { name: "Bob", tags: ["python"] }
]

all_tags = users.flat_map { |u| u[:tags] }
puts "all_tags: #{all_tags.inspect}"

matrix = [[1, 2], [3, 4], [5, 6]]
flat = matrix.flat_map { |row| row.map { |n| n * 2 } }
puts "flat: #{flat.inspect}"

numbers = [1, 2, 3, 4, 5, 6]
even_doubled = numbers.filter_map do |n|
  n * 2 if n.even?
end
puts "even_doubled: #{even_doubled.inspect}"

users = [
  { name: "John", age: 30, active: true },
  { name: "Mary", age: 25, active: false },
  { name: "Bob", age: 35, active: true }
]

active_names = users.filter_map do |u|
  u[:name].upcase if u[:active]
end
puts "active_names: #{active_names.inspect}"

# Practical patterns
puts "\n--- Practical Patterns ---"

# Frequency analysis
text = "the quick brown fox jumps over the lazy dog the fox"
words = text.downcase.scan(/\w+/)
freq = words.tally.sort_by { |_, count| -count }
puts "top 3: #{freq.first(3).inspect}"

# Grouping and aggregation
orders = [
  { customer: "John", product: "Laptop", amount: 1200 },
  { customer: "Mary", product: "Phone", amount: 800 },
  { customer: "John", product: "Mouse", amount: 50 },
  { customer: "Bob", product: "Keyboard", amount: 100 }
]

by_customer = orders.group_by { |o| o[:customer] }
by_customer.each do |customer, customer_orders|
  total = customer_orders.sum { |o| o[:amount] }
  puts "#{customer}: $#{total}"
end

# Data pipeline
users = [
  { name: "John", age: 30, salary: 5000, active: true },
  { name: "Mary", age: 25, salary: 6000, active: false },
  { name: "Bob", age: 35, salary: 4500, active: true },
  { name: "Alice", age: 28, salary: 5500, active: true }
]

result = users
  .select { |u| u[:active] }
  .map { |u| { name: u[:name], salary: u[:salary] } }
  .sort_by { |u| -u[:salary] }
  .first(2)

puts "pipeline: #{result.inspect}"

puts "\nSESSION66-OK"
