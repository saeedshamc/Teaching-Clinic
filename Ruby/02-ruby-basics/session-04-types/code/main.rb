# جلسه ۴ — Types Demo
puts "=== Types Demo ==="

# nil
puts "\n--- nil ---"
x = nil
puts x.inspect
puts x.nil?
puts x.class

# truthiness
puts "\n--- Truthiness ---"
puts "nil is falsy: #{(nil ? 'no' : 'yes')}"
puts "false is falsy: #{(false ? 'no' : 'yes')}"
puts "0 is truthy: #{(0 ? 'yes' : 'no')}"
puts "empty string is truthy: #{('' ? 'yes' : 'no')}"
puts "empty array is truthy: #{([] ? 'yes' : 'no')}"

# Integer
puts "\n--- Integer ---"
puts 42.class
puts 42.even?
puts 42.odd?
puts (-42).abs
puts 42.gcd(18)
puts 5 & 3  # AND
puts 5 | 3  # OR
puts 5 ^ 3  # XOR
puts 5 << 1 # left shift
puts 5 >> 1 # right shift

# Float
puts "\n--- Float ---"
pi = 3.14159
puts pi.class
puts pi.round(2)
puts pi.ceil
puts pi.floor
puts (1.0/0)   # Infinity
puts (0.0/0)   # NaN

# Type checking
puts "\n--- Type Checking ---"
x = 42
puts x.class
puts x.is_a?(Integer)
puts x.is_a?(Numeric)
puts x.is_a?(String)

# Conversion
puts "\n--- Conversion ---"
puts 42.to_s
puts "42".to_i
puts "3.14".to_f
puts "hello".to_sym
puts 42.to_f

# Numeric operations
puts "\n--- Numeric Operations ---"
puts 10 / 3    # integer division
puts 10.0 / 3  # float division
puts 10 % 3    # modulo
puts 2 ** 10   # power

begin
  1 / 0
rescue ZeroDivisionError => e
  puts "Division by zero: #{e.message}"
end

puts "\nSESSION04-OK"
