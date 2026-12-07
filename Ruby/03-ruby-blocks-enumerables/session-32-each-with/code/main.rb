# جلسه ۳۲ — each_with_index و each_with_object Demo
puts "=== each_with_index و each_with_object ==="

# each_with_index
puts "\n--- each_with_index ---"
["a", "b", "c"].each_with_index do |item, index|
  puts "  #{index}: #{item}"
end

# each_with_index returns enumerator
enum = [1, 2, 3].each_with_index
puts "enum.next: #{enum.next.inspect}"
puts "enum.next: #{enum.next.inspect}"

# each_with_index with map
result = ["a", "b", "c"].each_with_index.map do |item, i|
  "#{i}: #{item}"
end
puts "each_with_index.map: #{result.inspect}"

# each_with_index for finding index
index = nil
["a", "b", "c"].each_with_index do |item, i|
  index = i if item == "b"
end
puts "Index of 'b': #{index}"

# each_with_index for modifying array
arr = [1, 2, 3, 4, 5]
arr.each_with_index do |item, i|
  arr[i] = item * 2
end
puts "Modified array: #{arr.inspect}"

# each_with_object
puts "\n--- each_with_object ---"
evens = [1, 2, 3, 4, 5].each_with_object([]) do |x, acc|
  acc << x if x.even?
end
puts "Evens: #{evens.inspect}"

counts = [1, 2, 2, 3, 3, 3].each_with_object(Hash.new(0)) do |x, hash|
  hash[x] += 1
end
puts "Counts: #{counts.inspect}"

stats = [1, 2, 3, 4, 5].each_with_object({sum: 0, count: 0, max: 0}) do |x, acc|
  acc[:sum] += x
  acc[:count] += 1
  acc[:max] = x if x > acc[:max]
end
puts "Stats: #{stats.inspect}"

result = [1, 2, 3].each_with_object([]) { |x, acc| acc << x * 2 }
puts "each_with_object result: #{result.inspect}"

# Comparison
puts "\n--- Comparison ---"
# each_with_index for index operations
["a", "b", "c"].each_with_index do |item, i|
  puts "  Index #{i}: #{item}"
end

# each_with_object for accumulation
evens = [1, 2, 3, 4, 5].each_with_object([]) do |x, acc|
  doubled = x * 2
  acc << doubled if doubled.even?
end
puts "Evens doubled: #{evens.inspect}"

# Practical patterns
puts "\n--- Practical Patterns ---"
# Building hash from array
users = [
  {name: "Alice", age: 30},
  {name: "Bob", age: 25},
  {name: "Charlie", age: 35}
]

name_to_age = users.each_with_object({}) do |user, hash|
  hash[user[:name]] = user[:age]
end
puts "name_to_age: #{name_to_age.inspect}"

# Grouping with index
result = [1, 2, 3, 4, 5].each_with_index.each_with_object({even: [], odd: []}) do |(item, i), acc|
  if i.even?
    acc[:even] << item
  else
    acc[:odd] << item
  end
end
puts "Grouped by index parity: #{result.inspect}"

# Complex transformation
result = [1, 2, 3, 4, 5].each_with_object([]) do |x, acc|
  if x.even?
    acc << x * 2
  else
    acc << x
  end
end
puts "Complex transform: #{result.inspect}"

# Performance demo
puts "\n--- Performance ---"
require 'benchmark'
large_array = (1..10_000).to_a

puts "map+select: #{Benchmark.measure { large_array.map { |x| x * 2 }.select(&:even?) }.real.round(4)}s"
puts "each_with_object: #{Benchmark.measure { large_array.each_with_object([]) { |x, acc| doubled = x * 2; acc << doubled if doubled.even? } }.real.round(4)}s"
puts "each_with_index: #{Benchmark.measure { large_array.each_with_index { |x, i| } }.real.round(4)}s"

puts "\nSESSION32-OK"
