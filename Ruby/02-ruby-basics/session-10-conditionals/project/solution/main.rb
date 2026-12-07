# پروژهٔ جلسه ۱۰ — Conditional Engine Solution
puts "=== Conditional Engine ==="

# Grade calculator
def grade(score)
  case score
  when 90..100 then "A"
  when 80...90 then "B"
  when 70...80 then "C"
  when 60...70 then "D"
  else "F"
  end
end

puts "Grades:"
[95, 85, 75, 65, 55].each do |score|
  puts "  #{score}: #{grade(score)}"
end

# Status checker
class User
  attr_reader :name, :age, :admin

  def initialize(name, age, admin = false)
    @name = name
    @age = age
    @admin = admin
  end

  def adult?
    @age >= 18
  end

  def can_access?
    @admin || adult?
  end

  def status
    return "Admin" if @admin
    return "Adult" if adult?
    "Minor"
  end
end

puts "\nUser status:"
users = [
  User.new("Alice", 30, true),
  User.new("Bob", 25, false),
  User.new("Charlie", 15, false)
]

users.each do |user|
  puts "  #{user.name}: #{user.status} (can_access: #{user.can_access?})"
end

# Safe navigation demo
puts "\nSafe navigation:"
user = users.first
puts "  user&.name: #{user&.name}"
puts "  nil&.name: #{nil&.name.inspect}"

# Nested safe navigation
data = { user: { profile: { name: "Alice" } } }
puts "  Nested: #{data.dig(:user, :profile, :name)}"

# Truthiness demo
puts "\nTruthiness:"
values = [nil, false, 0, "", [], {}]
values.each do |val|
  result = val ? "truthy" : "falsy"
  puts "  #{val.inspect}: #{result}"
end

# Modifier conditionals
puts "\nModifier conditionals:"
puts "This prints" if true
puts "This doesn't" unless false
puts "Empty array check" if [].empty?

puts "\nPROJECT-COMPLETE"
