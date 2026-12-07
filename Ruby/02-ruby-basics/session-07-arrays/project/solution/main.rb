# پروژهٔ جلسه ۷ — Array Processor Solution
puts "=== Array Processor ==="

# Build array
numbers = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]
puts "Original: #{numbers.inspect}"

# Transform with map
squared = numbers.map { |x| x * x }
puts "Squared: #{squared.inspect}"

# Filter
evens = numbers.select { |x| x.even? }
odds = numbers.reject { |x| x.even? }
puts "Evens: #{evens.inspect}"
puts "Odds: #{odds.inspect}"

# Sort
sorted = numbers.sort
puts "Sorted: #{sorted.inspect}"
puts "Sorted reverse: #{sorted.reverse.inspect}"
puts "Sorted by abs: #{numbers.sort_by { |x| x.abs }.inspect}"

# Unique
unique = numbers.uniq
puts "Unique: #{unique.inspect}"
puts "Unique count: #{unique.length}"

# Flatten nested
nested = [1, [2, 3], [4, [5, 6]], [[7, 8]]]
puts "Nested: #{nested.inspect}"
puts "Flattened: #{nested.flatten.inspect}"
puts "Flatten(1): #{nested.flatten(1).inspect}"

# Compact
with_nils = [1, nil, 2, nil, 3, nil, 4]
puts "With nils: #{with_nils.inspect}"
puts "Compact: #{with_nils.compact.inspect}"

# Each with index
puts "\nIndex and value:"
numbers.each_with_index do |num, idx|
  puts "  #{idx}: #{num}"
end

# Find operations
puts "\nFind operations:"
puts "First even: #{numbers.find { |x| x.even? }}"
puts "First > 5: #{numbers.find { |x| x > 5 }}"
puts "Index of 5: #{numbers.index(5)}"
puts "Count > 3: #{numbers.count { |x| x > 3 }}"

# Zip
letters = %w[a b c d e f g h i j k]
puts "\nZip (first 5):"
numbers.first(5).zip(letters.first(5)).each do |num, letter|
  puts "  #{letter}: #{num}"
end

# Performance: lazy evaluation
large_array = (1..10000).to_a
puts "\nPerformance demo:"
puts "Lazy map+select: #{large_array.lazy.map { |x| x * 2 }.select { |x| x > 100 }.first(5).inspect}"

puts "\nPROJECT-COMPLETE"
