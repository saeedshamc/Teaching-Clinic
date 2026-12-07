# پاسخ تمرین‌های جلسه ۶۵

## آسان
```ruby
puts 5 & 3   # => 1
puts 5 | 3   # => 7
puts 5 ^ 3   # => 6
puts ~5      # => -6
puts 1 << 4  # => 16
puts 16 >> 4 # => 1
```

### ۲. Binary
```ruby
puts 255.to_s(2)  # => "11111111"
puts 0b1010       # => 10
```

## متوسط
```ruby
READ = 1 << 0
WRITE = 1 << 1
EXECUTE = 1 << 2

perms = READ | WRITE
perms & READ != 0  # => true
```

### ۴. Feature flags
```ruby
class FeatureFlags
  def initialize(flags = 0)
    @flags = flags
  end

  def enable(flag)
    @flags |= flag
  end

  def enabled?(flag)
    (@flags & flag) != 0
  end
end
```

### ۵. Color
```ruby
def to_i
  (@r << 16) | (@g << 8) | @b
end

def self.from_i(value)
  r = (value >> 16) & 0xFF
  g = (value >> 8) & 0xFF
  b = value & 0xFF
  new(r, g, b)
end
```

## سخت
```ruby
def power_of_2?(n)
  n > 0 && (n & (n - 1)) == 0
end

def count_bits(n)
  count = 0
  while n > 0
    count += n & 1
    n >>= 1
  end
  count
end
```

### ۸. Bit packing
```ruby
def pack_bits(values, bits_per_value)
  result = 0
  values.each_with_index do |value, i|
    result |= value << (i * bits_per_value)
  end
  result
end

def unpack_bits(packed, bits_per_value, count)
  (0...count).map do |i|
    (packed >> (i * bits_per_value)) & ((1 << bits_per_value) - 1)
  end
end
```
