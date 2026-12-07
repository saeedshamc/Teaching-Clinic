# پروژهٔ جلسه ۲۷ — Data Processor Solution
puts "=== Data Processor ==="

# Data processor
class DataProcessor
  def self.transform(array, &block)
    array.map(&block)
  end

  def self.filter(array, &block)
    array.select(&block)
  end

  def self.reject(array, &block)
    array.reject(&block)
  end

  def self.filter_map(array, &block)
    array.filter_map(&block)
  end

  def self.reduce(array, initial = nil, &block)
    initial ? array.reduce(initial, &block) : array.reduce(&block)
  end

  def self.group_by(array, &block)
    array.group_by(&block)
  end

  def self.transform_values(hash, &block)
    hash.transform_values(&block)
  end

  def self.partition(array, &block)
    array.partition(&block)
  end
end

# Test data
users = [
  {name: "Alice", dept: "Eng", salary: 100000, active: true},
  {name: "Bob", dept: "Sales", salary: 80000, active: true},
  {name: "Charlie", dept: "Eng", salary: 120000, active: false},
  {name: "Diana", dept: "HR", salary: 90000, active: true}
]

# Basic transformations
puts "Basic transformations:"
puts "  Names: #{DataProcessor.transform(users) { |u| u[:name] }.inspect}"
puts "  Active users: #{DataProcessor.filter(users) { |u| u[:active] }.map { |u| u[:name] }.inspect}"
puts "  Inactive users: #{DataProcessor.reject(users) { |u| u[:active] }.map { |u| u[:name] }.inspect}"

# Complex filtering
puts "\nComplex filtering:"
high_earners = DataProcessor.filter(users) { |u| u[:salary] > 90000 }
puts "  High earners: #{high_earners.map { |u| "#{u[:name]} (#{u[:salary]})" }.inspect}"

# Group and transform
puts "\nGroup and transform:"
grouped = DataProcessor.group_by(users) { |u| u[:dept] }
puts "  Grouped by dept: #{grouped.keys.inspect}"
transformed = DataProcessor.transform_values(grouped) { |group| group.map { |u| u[:name] } }
puts "  Names by dept: #{transformed.inspect}"

# Reduce for aggregation
puts "\nReduce for aggregation:"
total_salary = DataProcessor.reduce(users, 0) { |sum, u| sum + u[:salary] }
puts "  Total salary: #{total_salary}"

avg_salary = total_salary.to_f / users.size
puts "  Average salary: #{avg_salary.round(2)}"

salary_by_dept = DataProcessor.reduce(users, Hash.new(0)) do |hash, u|
  hash[u[:dept]] += u[:salary]
  hash
end
puts "  Salary by dept: #{salary_by_dept.inspect}"

# Filter map
puts "\nFilter map:"
active_high_earners = DataProcessor.filter_map(users) do |u|
  "#{u[:name]}: #{u[:salary]}" if u[:active] && u[:salary] > 80000
end
puts "  Active high earners: #{active_high_earners.inspect}"

# Partition
puts "\nPartition:"
active, inactive = DataProcessor.partition(users) { |u| u[:active] }
puts "  Active: #{active.map { |u| u[:name] }.inspect}"
puts "  Inactive: #{inactive.map { |u| u[:name] }.inspect}"

# Complex patterns
puts "\nComplex patterns:"
# Nested transform
salary_ranges = users.map do |u|
  range = case u[:salary]
          when 0...80000 then "low"
          when 80000...100000 then "medium"
          else "high"
          end
  { name: u[:name], range: range }
end
puts "  Salary ranges: #{salary_ranges.inspect}"

# Stats
stats = users.reduce({count: 0, total: 0, max: 0, min: Float::INFINITY}) do |acc, u|
  acc[:count] += 1
  acc[:total] += u[:salary]
  acc[:max] = u[:salary] if u[:salary] > acc[:max]
  acc[:min] = u[:salary] if u[:salary] < acc[:min]
  acc
end
puts "  Stats: #{stats.inspect}"
puts "  Average: #{(stats[:total].to_f / stats[:count]).round(2)}"

puts "\nPROJECT-COMPLETE"
