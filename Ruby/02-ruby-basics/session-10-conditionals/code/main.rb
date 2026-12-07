# جلسه ۱۰ — Conditionals Demo
puts "=== Conditionals Demo ==="

# if/elsif/else
puts "\n--- if/elsif/else ---"
age = 25
if age >= 18
  puts "Adult"
elsif age >= 13
  puts "Teenager"
else
  puts "Child"
end

# unless
puts "\n--- unless ---"
unless age < 18
  puts "Not a child"
end

unless false
  puts "This runs"
else
  puts "This doesn't"
end

# case/when
puts "\n--- case/when ---"
def grade(score)
  case score
  when 90..100 then "A"
  when 80...90 then "B"
  when 70...80 then "C"
  when 60...70 then "D"
  else "F"
  end
end

[95, 85, 75, 65, 55].each do |score|
  puts "Score #{score}: #{grade(score)}"
end

# case with multiple values
puts "\n--- case multiple ---"
day = "Saturday"
case day
when "Saturday", "Sunday" then puts "Weekend"
when "Monday".."Friday" then puts "Weekday"
else puts "Unknown"
end

# case with class
puts "\n--- case class ---"
obj = "hello"
case obj
when String then puts "String"
when Integer then puts "Integer"
when Array then puts "Array"
else puts "Other"
end

# Ternary
puts "\n--- Ternary ---"
status = age >= 18 ? "Adult" : "Minor"
puts "Status: #{status}"

score = 85
grade = score >= 90 ? "A" : score >= 80 ? "B" : "F"
puts "Grade: #{grade}"

# Modifier conditionals
puts "\n--- Modifier ---"
puts "Adult" if age >= 18
puts "Error" unless false
puts "Empty" if [].empty?

# Truthiness
puts "\n--- Truthiness ---"
puts "nil is falsy: #{(nil ? 'truthy' : 'falsy')}"
puts "false is falsy: #{(false ? 'truthy' : 'falsy')}"
puts "0 is truthy: #{(0 ? 'truthy' : 'falsy')}"
puts "empty string is truthy: #{('' ? 'truthy' : 'falsy')}"
puts "empty array is truthy: #{([] ? 'truthy' : 'falsy')}"
puts "empty hash is truthy: #{({} ? 'truthy' : 'falsy')}"

# Logical operators
puts "\n--- Logical ---"
has_id = true
puts "age >= 18 && has_id: #{(age >= 18 && has_id) ? 'true' : 'false'}"
puts "age < 18 || has_id: #{(age < 18 || has_id) ? 'true' : 'false'}"

name = nil || "Anonymous"
puts "nil || 'Anonymous': #{name}"

# Safe navigation
puts "\n--- Safe Navigation ---"
user = nil
puts "user&.name: #{user&.name.inspect}"

user = { name: "Alice" }
puts "user[:name]&.upcase: #{user[:name]&.upcase}"

# Custom condition
puts "\n--- Custom Condition ---"
class User
  attr_reader :age
  def initialize(age)
    @age = age
  end
  def adult?
    @age >= 18
  end
end

u = User.new(25)
puts "User adult?: #{u.adult?}"
u2 = User.new(15)
puts "User2 adult?: #{u2.adult?}"

puts "\nSESSION10-OK"
