# پاسخ تمرین‌های جلسه ۴

## آسان
```ruby
puts nil ? "truthy" : "falsy"   # => falsy
puts false ? "truthy" : "falsy" # => falsy
puts 0 ? "truthy" : "falsy"     # => truthy
```

### ۲. Integer vs Float
```ruby
puts 10 / 3    # => 3 (integer)
puts 10.0 / 3  # => 3.333...
puts 10 / 3.0  # => 3.333...
```

## متوسط
```ruby
puts "42".to_i      # => 42
puts "3.14".to_f    # => 3.14
puts 42.to_s        # => "42"
puts "hello".to_sym # => :hello
```

### ۴. Bit ops
```ruby
puts 5 & 3  # => 1
puts 5 | 3  # => 7
puts 5 ^ 3  # => 6
puts ~5     # => -6
```

## سخت
```ruby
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
```

### ۶. Edge cases
```ruby
puts (1.0/0)   # => Infinity
puts (-1.0/0)  # => -Infinity
puts (0.0/0)   # => NaN
puts Float::INFINITY
puts Float::NAN.nan?
```
