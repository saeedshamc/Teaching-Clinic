# جلسه ۷ — Arrays Demo
puts "=== Arrays Demo ==="

# Construction
puts "\n--- Construction ---"
numbers = [1, 2, 3, 4, 5]
mixed = [1, "two", :three, [4, 5]]
empty = []
puts "Numbers: #{numbers.inspect}"
puts "Mixed: #{mixed.inspect}"
puts "Empty: #{empty.inspect}"

puts "Array.new(5): #{Array.new(5).inspect}"
puts "Array.new(5, 0): #{Array.new(5, 0).inspect}"
puts "Array.new(3) { |i| i * i }: #{Array.new(3) { |i| i * i }.inspect}"
puts "(1..5).to_a: #{(1..5).to_a.inspect}"
puts "('a'..'e').to_a: #{('a'..'e').to_a.inspect}"
puts "%w[hello world ruby]: #{%w[hello world ruby].inspect}"

# Access
puts "\n--- Access ---"
arr = [10, 20, 30, 40, 50]
puts "arr[0]: #{arr[0]}"
puts "arr[-1]: #{arr[-1]}"
puts "arr.first: #{arr.first}"
puts "arr.last: #{arr.last}"
puts "arr[1..3]: #{arr[1..3].inspect}"
puts "arr[1...3]: #{arr[1...3].inspect}"

# Modify
puts "\n--- Modify ---"
arr = [10, 20, 30, 40, 50]
arr[0] = 99
puts "After arr[0] = 99: #{arr.inspect}"
arr << 60
puts "After << 60: #{arr.inspect}"
arr.push(70)
puts "After push(70): #{arr.inspect}"
arr.unshift(0)
puts "After unshift(0): #{arr.inspect}"
puts "pop: #{arr.pop}"
puts "shift: #{arr.shift}"
puts "After pop/shift: #{arr.inspect}"

arr.delete(30)
puts "After delete(30): #{arr.inspect}"
arr.delete_at(1)
puts "After delete_at(1): #{arr.inspect}"

# Iteration
puts "\n--- Iteration ---"
arr = [1, 2, 3, 4, 5]
puts "each:"
arr.each { |x| print "#{x} " }
puts "\neach_with_index:"
arr.each_with_index { |x, i| print "#{i}:#{x} " }
puts "\nmap (square): #{arr.map { |x| x * x }.inspect}"
puts "select (even): #{arr.select { |x| x.even? }.inspect}"
puts "reject (even): #{arr.reject { |x| x.even? }.inspect}"
puts "find (even): #{arr.find { |x| x.even? }}"
puts "find_index (>3): #{arr.find_index { |x| x > 3 }}"
puts "count (>3): #{arr.count { |x| x > 3 }}"
puts "any? (>4): #{arr.any? { |x| x > 4 }}"
puts "all? (>0): #{arr.all? { |x| x > 0 }}"
puts "none? (<0): #{arr.none? { |x| x < 0 }}"

# Sorting
puts "\n--- Sorting ---"
arr = [3, 1, 4, 1, 5, 9, 2, 6]
puts "Original: #{arr.inspect}"
puts "sort: #{arr.sort.inspect}"
puts "sort.reverse: #{arr.sort.reverse.inspect}"
puts "sort_by(-x): #{arr.sort_by { |x| -x }.inspect}"
puts "shuffle: #{arr.shuffle.inspect}"
puts "reverse: #{arr.reverse.inspect}"
puts "rotate(2): #{arr.rotate(2).inspect}"

# Array operations
puts "\n--- Operations ---"
arr1 = [1, 2, 3]
arr2 = [4, 5, 6]
puts "arr1 + arr2: #{(arr1 + arr2).inspect}"
puts "arr1 * 2: #{(arr1 * 2).inspect}"
puts "arr1.concat(arr2): #{arr1.concat(arr2).inspect}"

# Flatten
puts "\n--- Flatten ---"
nested = [1, [2, 3], [4, [5, 6]]]
puts "Original: #{nested.inspect}"
puts "flatten: #{nested.flatten.inspect}"
puts "flatten(1): #{nested.flatten(1).inspect}"

# Compact & Uniq
puts "\n--- Compact & Uniq ---"
puts "compact: #{[1, nil, 2, nil, 3].compact.inspect}"
puts "uniq: #{[1, 2, 2, 3, 3, 3].uniq.inspect}"
puts "uniq(&:even?): #{[1, 2, 3, 4].uniq(&:even?).inspect}"

# Include?
puts "\n--- Include? ---"
arr = [1, 2, 3, 4, 5]
puts "include?(3): #{arr.include?(3)}"
puts "index(3): #{arr.index(3)}"
puts "index(10): #{arr.index(10).inspect}"

# Nested arrays
puts "\n--- Nested Arrays ---"
matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
]
puts "matrix[0][1]: #{matrix[0][1]}"
puts "matrix[1]: #{matrix[1].inspect}"
puts "transpose: #{matrix.transpose.inspect}"
puts "zip: #{[1, 2, 3].zip(['a', 'b', 'c']).inspect}"

puts "\nSESSION07-OK"
