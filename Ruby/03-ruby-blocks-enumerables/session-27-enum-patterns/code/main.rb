# جلسه ۲۷ — Enum Patterns Demo
puts "=== Enum Patterns ==="

# map patterns
puts "\n--- map patterns ---"
puts "Basic map: #{[1, 2, 3].map { |x| x * 2 }.inspect}"
puts "Map with index: #{["a", "b", "c"].map.with_index { |item, i| "#{i}: #{item}" }.inspect}"
puts "Map with symbol proc: #{["hello", "world"].map(&:upcase).inspect}"
puts "Map with method object: #{[{name: "Alice"}, {name: "Bob"}].map { |u| u[:name].upcase }.inspect}"

# select/reject patterns
puts "\n--- select/reject patterns ---"
puts "Select even: #{[1, 2, 3, 4, 5].select(&:even?).inspect}"
puts "Reject even: #{[1, 2, 3, 4, 5].reject(&:even?).inspect}"
puts "Select with index: #{["a", "b", "c", "d"].select.with_index { |item, i| i.even? }.inspect}"
puts "Filter_map: #{[1, 2, 3, 4, 5].filter_map { |x| x * 2 if x.even? }.inspect}"
puts "Grep Integer: #{[1, "two", 3, "four"].grep(Integer).inspect}"
puts "Grep regex: #{["hello", "world", "ruby"].grep(/o/).inspect}"

# reduce patterns
puts "\n--- reduce patterns ---"
puts "Reduce sum: #{[1, 2, 3, 4, 5].reduce(:+)}"
puts "Reduce with initial: #{[1, 2, 3].reduce(10) { |acc, x| acc + x }}"
puts "Reduce to string: #{["hello", "world", "ruby"].reduce("") { |acc, word| acc + word + " " }.inspect}"
puts "Reduce to hash: #{[{name: "Alice", age: 30}, {name: "Bob", age: 25}].reduce({}) { |hash, user| hash[user[:name]] = user[:age]; hash }.inspect}"
puts "Reduce max: #{[3, 1, 4, 1, 5].reduce { |max, x| x > max ? x : max }}"

# Practical patterns
puts "\n--- Practical Patterns ---"
# Transform + Filter
puts "Transform + filter:"
evens_doubled = [1, 2, 3, 4, 5].filter_map { |x| x * 2 if x.even? }
puts "  filter_map: #{evens_doubled.inspect}"

evens_doubled2 = [1, 2, 3, 4, 5].select(&:even?).map { |x| x * 2 }
puts "  select + map: #{evens_doubled2.inspect}"

# Group + Transform
puts "\nGroup + transform:"
users = [
  {name: "Alice", dept: "Eng"},
  {name: "Bob", dept: "Sales"},
  {name: "Charlie", dept: "Eng"}
]
grouped = users.group_by { |u| u[:dept] }
puts "  Grouped: #{grouped.inspect}"
transformed = grouped.transform_values { |group| group.map { |u| u[:name] } }
puts "  Transformed: #{transformed.inspect}"

# Reduce for aggregation
puts "\nReduce for aggregation:"
sales = [
  {product: "A", amount: 100},
  {product: "B", amount: 200},
  {product: "A", amount: 150}
]
total_by_product = sales.reduce(Hash.new(0)) do |hash, sale|
  hash[sale[:product]] += sale[:amount]
  hash
end
puts "  Total by product: #{total_by_product.inspect}"

total = sales.reduce(0) { |sum, sale| sum + sale[:amount] }
count = sales.size
average = total.to_f / count
puts "  Total: #{total}, Average: #{average}"

# Complex patterns
puts "\n--- Complex Patterns ---"
# Nested map
matrix = [[1, 2], [3, 4], [5, 6]]
flattened = matrix.flat_map { |row| row.map { |x| x * 2 } }
puts "  Nested map: #{flattened.inspect}"

# Map with conditions
result = [1, 2, 3, 4, 5].map do |x|
  if x.even?
    x * 2
  else
    x
  end
end
puts "  Map with conditions: #{result.inspect}"

# Reduce with complex logic
stats = [1, 2, 3, 4, 5].reduce({sum: 0, count: 0, max: 0}) do |acc, x|
  acc[:sum] += x
  acc[:count] += 1
  acc[:max] = x if x > acc[:max]
  acc
end
puts "  Stats: #{stats.inspect}"
puts "  Average: #{stats[:sum].to_f / stats[:count]}"

puts "\nSESSION27-OK"
