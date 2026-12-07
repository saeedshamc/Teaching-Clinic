# جلسه ۱۱ — Loops Demo
puts "=== Loops Demo ==="

# while
puts "\n--- while ---"
count = 0
while count < 5
  print "#{count} "
  count += 1
end
puts ""

# until
puts "\n--- until ---"
count = 0
until count >= 5
  print "#{count} "
  count += 1
end
puts ""

# times
puts "\n--- times ---"
5.times { |i| print "#{i} " }
puts ""

# upto
puts "\n--- upto ---"
1.upto(5) { |i| print "#{i} " }
puts ""

# downto
puts "\n--- downto ---"
5.downto(1) { |i| print "#{i} " }
puts ""

# step
puts "\n--- step ---"
1.step(10, 2) { |i| print "#{i} " }
puts ""

# each
puts "\n--- each ---"
[1, 2, 3].each { |x| print "#{x} " }
puts ""
[1, 2, 3].each_with_index { |x, i| print "#{i}:#{x} " }
puts ""

# hash each
puts "\n--- hash each ---"
{ a: 1, b: 2 }.each { |k, v| print "#{k}=#{v} " }
puts ""

# string each
puts "\n--- string each ---"
"hi".each_char { |c| print "#{c} " }
puts ""

# break
puts "\n--- break ---"
(1..10).each do |i|
  break if i > 5
  print "#{i} "
end
puts ""

# next
puts "\n--- next ---"
(1..5).each do |i|
  next if i.even?
  print "#{i} "
end
puts ""

# loop do
puts "\n--- loop do ---"
count = 0
loop do
  print "#{count} "
  count += 1
  break if count >= 5
end
puts ""

# accumulator
puts "\n--- accumulator ---"
sum = 0
(1..10).each { |i| sum += i }
puts "Sum (1..10): #{sum}"
puts "Sum via inject: #{(1..10).inject(:+)}"
puts "Product (1..5): #{(1..5).inject(:*)}"

# custom enumerable
puts "\n--- custom enumerable ---"
class Counter
  include Enumerable
  def each
    yield 1
    yield 2
    yield 3
  end
end
Counter.new.each { |x| print "#{x} " }
puts ""

puts "\nSESSION11-OK"
