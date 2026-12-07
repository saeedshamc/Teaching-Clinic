# جلسه ۳ — نمونهٔ کامل
puts "=== First Script Demo ==="

# Different output methods
puts "puts: adds newline"
print "print: no newline"
puts " <- continues on same line"
p "p: inspect method"
pp({nested: {data: [1,2,3]}})

# Variables
name = "Alice"
age = 30
puts "Name: #{name}, Age: #{age}"

# String methods
puts "\n--- String Methods ---"
puts "hello".upcase
puts "WORLD".downcase
puts "  trim  ".strip
puts "a,b,c".split(",")
puts "hello world".gsub("world", "Ruby")

# Numbers
puts "\n--- Numbers ---"
puts 10 + 5
puts 10 / 3       # integer division => 3
puts 10.0 / 3     # float division => 3.333...
puts 2 ** 10      # exponent => 1024
puts 10 % 3       # modulo => 1

# Arrays
puts "\n--- Arrays ---"
fruits = ["apple", "banana", "cherry"]
puts fruits.inspect
puts fruits.first
puts fruits.last
puts fruits.length
puts fruits[1]

# Hashes
puts "\n--- Hashes ---"
person = {name: "Bob", age: 25, city: "Tehran"}
puts person[:name]
puts person[:age]
person.each do |key, value|
  puts "#{key}: #{value}"
end

# Conditionals
puts "\n--- Conditionals ---"
if age > 18
  puts "Adult"
elsif age > 12
  puts "Teenager"
else
  puts "Child"
end

# Loops
puts "\n--- Loops ---"
3.times { |i| puts "Iteration #{i}" }
(1..5).each { |n| puts "Number: #{n}" }

puts "\nSESSION03-OK"
