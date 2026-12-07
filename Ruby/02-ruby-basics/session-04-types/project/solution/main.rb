# پروژهٔ جلسه ۴ — Type Checker Solution
puts "=== Type Checker Project ==="

# Type detection
def type_of(value)
  case value
  when nil then "nil"
  when true, false then "boolean"
  when Integer then "integer"
  when Float then "float"
  when String then "string"
  when Symbol then "symbol"
  when Array then "array"
  when Hash then "hash"
  else value.class.to_s
  end
end

# Test values
test_values = [nil, true, 42, 3.14, "hello", :symbol, [1,2], {a: 1}]
test_values.each do |v|
  puts "#{v.inspect} => #{type_of(v)}"
end

# Conversion demo
puts "\n--- Conversions ---"
puts "42".to_i
puts "3.14".to_f
puts 42.to_s
puts "hello".to_sym

# Numeric operations
puts "\n--- Numeric Operations ---"
puts "10 / 3 = #{10 / 3}"
puts "10.0 / 3 = #{10.0 / 3}"
puts "10 % 3 = #{10 % 3}"
puts "2 ** 10 = #{2 ** 10}"

# Edge cases
puts "\n--- Edge Cases ---"
puts "1.0/0 = #{1.0/0}"
puts "0.0/0 = #{0.0/0}"
puts "Float::INFINITY = #{Float::INFINITY}"
puts "Float::NAN.nan? = #{Float::NAN.nan?}"

puts "\nPROJECT-COMPLETE"
