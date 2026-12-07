# جلسه ۹ — Ranges Demo
puts "=== Ranges Demo ==="

# Inclusive vs Exclusive
puts "\n--- Inclusive vs Exclusive ---"
puts "(1..5): #{(1..5).to_a.inspect}"
puts "(1...5): #{(1...5).to_a.inspect}"
puts "('a'..'e'): #{('a'..'e').to_a.inspect}"
puts "('a'...'e'): #{('a'...'e').to_a.inspect}"

# Range methods
puts "\n--- Range Methods ---"
range = (1..10)
puts "first: #{range.first}"
puts "last: #{range.last}"
puts "begin: #{range.begin}"
puts "end: #{range.end}"
puts "size: #{range.size}"
puts "include?(5): #{range.include?(5)}"
puts "cover?(5): #{range.cover?(5)}"
puts "step(2): #{range.step(2).to_a.inspect}"
puts "map: #{range.map { |x| x * 2 }.inspect}"

# Iteration
puts "\n--- Iteration ---"
puts "each:"
(1..5).each { |x| print "#{x} " }
puts "\nstep(2):"
(1..10).step(2) { |x| print "#{x} " }
puts "\nmap: #{(1..5).map { |x| x * x }.inspect}"
puts "select even: #{(1..10).select { |x| x.even? }.inspect}"

# Comparison
puts "\n--- Comparison ---"
r1 = (1..5)
r2 = (1..5)
r3 = (1..10)
r4 = (2..5)
puts "r1 == r2: #{r1 == r2}"
puts "r1 == r3: #{r1 == r3}"
puts "r1.eql?(r2): #{r1.eql?(r2)}"
puts "r1.min: #{r1.min}"
puts "r1.max: #{r1.max}"

# Beginless and Endless
puts "\n--- Beginless and Endless ---"
puts "(5..).first(5): #{(5..).first(5).inspect}"
puts "(5..).take(3): #{(5..).take(3).inspect}"
puts "(5..).lazy.map.first(3): #{(5..).lazy.map { |x| x * 2 }.first(3).inspect}"

# Range in case/when
puts "\n--- Case/When ---"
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

# String ranges
puts "\n--- String Ranges ---"
puts "('a'..'e'): #{('a'..'e').to_a.inspect}"
puts "('A'..'E'): #{('A'..'E').to_a.inspect}"

# Float ranges
puts "\n--- Float Ranges ---"
puts "(1.0..2.0).step(0.5): #{(1.0..2.0).step(0.5).to_a.inspect}"
puts "(0.0..1.0).step(0.25): #{(0.0..1.0).step(0.25).to_a.inspect}"

# Practical use
puts "\n--- Practical Use ---"
arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
puts "arr[2..5]: #{arr[2..5].inspect}"
puts "arr[2...5]: #{arr[2...5].inspect}"

str = "Hello World"
puts "str[0..4]: #{str[0..4]}"
puts "str[6..-1]: #{str[6..-1]}"
puts "str[-5..-1]: #{str[-5..-1]}"

# Pagination example
page = 3
per_page = 10
offset = (page - 1) * per_page
items = (offset...(offset + per_page))
puts "Page #{page} range: #{items.inspect}"

puts "\nSESSION09-OK"
