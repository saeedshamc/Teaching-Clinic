# پروژهٔ جلسه ۲۹ — Data Grouper Solution
puts "=== Data Grouper ==="

# Data grouper
class DataGrouper
  def self.group_by(collection, &block)
    collection.group_by(&block)
  end

  def self.partition(collection, &block)
    collection.partition(&block)
  end

  def self.chunk_while(collection, &block)
    collection.chunk_while(&block).to_a
  end

  def self.slice_when(collection, &block)
    collection.slice_when(&block).to_a
  end

  def self.tally(collection, &block)
    block ? collection.map(&block).tally : collection.tally
  end

  def self.transform_values(hash, &block)
    hash.transform_values(&block)
  end
end

# Test data
users = [
  {name: "Alice", dept: "Eng", salary: 100000, active: true},
  {name: "Bob", dept: "Sales", salary: 80000, active: true},
  {name: "Charlie", dept: "Eng", salary: 120000, active: false},
  {name: "Diana", dept: "HR", salary: 90000, active: true},
  {name: "Eve", dept: "Eng", salary: 110000, active: true}
]

# Group by department
puts "Group by department:"
grouped = DataGrouper.group_by(users) { |u| u[:dept] }
puts "  #{grouped.keys.inspect}"
grouped.each do |dept, members|
  puts "    #{dept}: #{members.map { |u| u[:name] }.join(", ")}"
end

# Transform values
puts "\nTransform values:"
names_by_dept = DataGrouper.transform_values(grouped) { |group| group.map { |u| u[:name] } }
puts "  #{names_by_dept.inspect}"

# Partition active/inactive
puts "\nPartition active/inactive:"
active, inactive = DataGrouper.partition(users) { |u| u[:active] }
puts "  Active: #{active.map { |u| u[:name] }.inspect}"
puts "  Inactive: #{inactive.map { |u| u[:name] }.inspect}"

# Chunk consecutive salaries
puts "\nChunk consecutive salaries:"
salaries = users.map { |u| u[:salary] }
groups = DataGrouper.chunk_while(salaries) { |a, b| (a / 10000) == (b / 10000) }
puts "  Salary groups: #{groups.inspect}"

# Slice when salary changes range
puts "\nSlice when salary changes range:"
sorted_salaries = salaries.sort
groups = DataGrouper.slice_when(sorted_salaries) { |a, b| (a / 10000) != (b / 10000) }
puts "  Salary ranges: #{groups.inspect}"

# Tally by department
puts "\nTally by department:"
tally = DataGrouper.tally(users) { |u| u[:dept] }
puts "  #{tally.inspect}"

# Tally by salary range
puts "\nTally by salary range:"
tally = DataGrouper.tally(users) do |u|
  case u[:salary]
  when 0...90000 then "low"
  when 90000...110000 then "medium"
  else "high"
  end
end
puts "  #{tally.inspect}"

# Complex grouping
puts "\nComplex grouping:"
# Group by department and activity
grouped = DataGrouper.group_by(users) { |u| "#{u[:dept]}-#{u[:active] ? 'active' : 'inactive'}" }
puts "  By dept+activity: #{grouped.keys.inspect}"

# Group consecutive items by property
temperatures = [20, 21, 22, 25, 26, 27, 30, 31, 32]
temp_groups = DataGrouper.chunk_while(temperatures) { |a, b| (a / 10) == (b / 10) }
puts "  Temperature groups: #{temp_groups.inspect}"

puts "\nPROJECT-COMPLETE"
