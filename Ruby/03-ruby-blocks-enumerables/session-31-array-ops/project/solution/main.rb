# پروژهٔ جلسه ۳۱ — Array Processor Solution
puts "=== Array Processor ==="

# Array processor
class ArrayProcessor
  def self.zip(*arrays)
    arrays.first.zip(*arrays[1..-1])
  end

  def self.flatten(array, depth = nil)
    depth ? array.flatten(depth) : array.flatten
  end

  def self.compact(array)
    array.compact
  end

  def self.uniq(array, &block)
    block ? array.uniq(&block) : array.uniq
  end

  def self.tally(array, &block)
    block ? array.map(&block).tally : array.tally
  end

  def self.pair(keys, values)
    keys.zip(values).to_h
  end

  def self.clean(array)
    array.compact.uniq
  end
end

# Test data
names = ["Alice", "Bob", "Charlie", "Diana", "Eve"]
ages = [30, 25, 35, 28, 32]
departments = ["Eng", "Sales", "Eng", "HR", "Eng"]

# Zip for pairing
puts "Zip pairing:"
users = ArrayProcessor.zip(names, ages, departments).map do |name, age, dept|
  {name: name, age: age, dept: dept}
end
puts "  #{users.inspect}"

# Flatten nested data
puts "\nFlatten nested:"
nested = [[1, 2], [3, 4], [5, [6, 7]]]
puts "  Flattened: #{ArrayProcessor.flatten(nested).inspect}"
puts "  Flatten(1): #{ArrayProcessor.flatten(nested, 1).inspect}"

# Clean data
data = [1, nil, 2, 2, nil, 3, 3, nil, 4]
puts "\nClean data:"
puts "  Original: #{data.inspect}"
puts "  Cleaned: #{ArrayProcessor.clean(data).inspect}"

# Uniq with block
users_dup = [
  {id: 1, name: "Alice", dept: "Eng"},
  {id: 2, name: "Bob", dept: "Sales"},
  {id: 1, name: "Alice", dept: "Eng"},
  {id: 3, name: "Charlie", dept: "Eng"}
]
puts "\nUniq by id:"
puts "  #{ArrayProcessor.uniq(users_dup) { |u| u[:id] }.inspect}"

# Tally for frequency
text = "the quick brown fox jumps over the lazy dog the fox"
words = text.split
puts "\nWord frequency:"
word_freq = ArrayProcessor.tally(words)
puts "  #{word_freq.inspect}"

# Tally by length
puts "\nTally by length:"
puts "  #{ArrayProcessor.tally(words) { |w| w.length }.inspect}"

# Complex patterns
puts "\nComplex patterns:"
# Group users by department, then count
users_by_dept = users.group_by { |u| u[:dept] }
puts "  Users by dept: #{users_by_dept.keys.inspect}"
puts "  Count by dept: #{users_by_dept.transform_values(&:size).inspect}"

# Find most common department
dept_freq = ArrayProcessor.tally(users) { |u| u[:dept] }
most_common = dept_freq.max_by { |dept, count| count }
puts "  Most common dept: #{most_common.inspect}"

puts "\nPROJECT-COMPLETE"
