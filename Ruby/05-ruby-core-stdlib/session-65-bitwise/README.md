# جلسه ۶۵ — Bitwise

## اهداف یادگیری
- Bitwise operators در Ruby
- & (AND)، | (OR)، ^ (XOR)، ~ (NOT)
- << (left shift)، >> (right shift)
- Practical uses: flags، permissions، compression
- Bit manipulation patterns

## Bitwise Operators

```ruby
# bitwise AND (&)
puts 5 & 3   # => 1 (0101 & 0011 = 0001)
puts 12 & 10 # => 8 (1100 & 1010 = 1000)

# bitwise OR (|)
puts 5 | 3   # => 7 (0101 | 0011 = 0111)
puts 12 | 10 # => 14 (1100 | 1010 = 1110)

# bitwise XOR (^)
puts 5 ^ 3   # => 6 (0101 ^ 0011 = 0110)
puts 12 ^ 10 # => 6 (1100 ^ 1010 = 0110)

# bitwise NOT (~)
puts ~5      # => -6 (inverts all bits)
puts ~0      # => -1

# left shift (<<)
puts 1 << 4  # => 16 (multiply by 16)
puts 5 << 2  # => 20 (multiply by 4)

# right shift (>>)
puts 16 >> 4 # => 1 (divide by 16)
puts 20 >> 2 # => 5 (divide by 4)
```

## Bit Flags

```ruby
# permission flags
READ = 1 << 0   # 1
WRITE = 1 << 1  # 2
EXECUTE = 1 << 2 # 4

# combine flags
permissions = READ | WRITE
puts permissions  # => 3

# check flags
puts (permissions & READ) != 0   # => true (has read)
puts (permissions & WRITE) != 0  # => true (has write)
puts (permissions & EXECUTE) != 0 # => false (no execute)

# add permission
permissions |= EXECUTE
puts permissions  # => 7

# remove permission
permissions &= ~EXECUTE
puts permissions  # => 3

# toggle permission
permissions ^= WRITE
puts permissions  # => 1 (write removed)
```

## Practical Uses

### File Permissions

```ruby
class FilePermissions
  READ = 1 << 0
  WRITE = 1 << 1
  EXECUTE = 1 << 2
  DELETE = 1 << 3

  def self.from_string(perms)
    value = 0
    value |= READ if perms.include?("r")
    value |= WRITE if perms.include?("w")
    value |= EXECUTE if perms.include?("x")
    value |= DELETE if perms.include?("d")
    value
  end

  def self.to_string(value)
    perms = ""
    perms += "r" if (value & READ) != 0
    perms += "w" if (value & WRITE) != 0
    perms += "x" if (value & EXECUTE) != 0
    perms += "d" if (value & DELETE) != 0
    perms
  end

  def self.can_read?(value)
    (value & READ) != 0
  end

  def self.can_write?(value)
    (value & WRITE) != 0
  end

  def self.can_execute?(value)
    (value & EXECUTE) != 0
  end
end

perms = FilePermissions.from_string("rwxd")
puts "Permissions: #{FilePermissions.to_string(perms)}"  # => "rwxd"
puts "Can read?: #{FilePermissions.can_read?(perms)}"     # => true
puts "Can write?: #{FilePermissions.can_write?(perms)}"   # => true
puts "Can execute?: #{FilePermissions.can_execute?(perms)}" # => true
```

### Feature Flags

```ruby
class FeatureFlags
  DARK_MODE = 1 << 0
  BETA_FEATURES = 1 << 1
  DEBUG_MODE = 1 << 2
  EXPERIMENTAL = 1 << 3

  def initialize(flags = 0)
    @flags = flags
  end

  def enable(flag)
    @flags |= flag
  end

  def disable(flag)
    @flags &= ~flag
  end

  def enabled?(flag)
    (@flags & flag) != 0
  end

  def dark_mode?
    enabled?(DARK_MODE)
  end

  def beta_features?
    enabled?(BETA_FEATURES)
  end

  def debug_mode?
    enabled?(DEBUG_MODE)
  end

  def experimental?
    enabled?(EXPERIMENTAL)
  end
end

flags = FeatureFlags.new
flags.enable(FeatureFlags::DARK_MODE)
flags.enable(FeatureFlags::BETA_FEATURES)

puts "Dark mode?: #{flags.dark_mode?}"      # => true
puts "Beta features?: #{flags.beta_features?}" # => true
puts "Debug mode?: #{flags.debug_mode?}"    # => false
```

### Color Flags (RGB)

```ruby
class Color
  attr_reader :r, :g, :b

  def initialize(r, g, b)
    @r = r & 0xFF
    @g = g & 0xFF
    @b = b & 0xFF
  end

  def to_hex
    sprintf("#%02x%02x%02x", @r, @g, @b)
  end

  def from_hex(hex)
    hex = hex.gsub("#", "")
    r = hex[0, 2].to_i(16)
    g = hex[2, 2].to_i(16)
    b = hex[4, 2].to_i(16)
    Color.new(r, g, b)
  end

  def blend(other, amount = 0.5)
    r = (@r * (1 - amount) + other.r * amount).round
    g = (@g * (1 - amount) + other.g * amount).round
    b = (@b * (1 - amount) + other.b * amount).round
    Color.new(r, g, b)
  end

  def to_i
    (@r << 16) | (@g << 8) | @b
  end

  def self.from_i(value)
    r = (value >> 16) & 0xFF
    g = (value >> 8) & 0xFF
    b = value & 0xFF
    new(r, g, b)
  end
end

red = Color.new(255, 0, 0)
blue = Color.new(0, 0, 255)
purple = red.blend(blue, 0.5)

puts "Red: #{red.to_hex}"
puts "Blue: #{blue.to_hex}"
puts "Purple: #{purple.to_hex}"
puts "Purple int: #{purple.to_i}"
puts "From int: #{Color.from_i(purple.to_i).to_hex}"
```

## Bit Manipulation Patterns

### Check if number is power of 2

```ruby
def power_of_2?(n)
  n > 0 && (n & (n - 1)) == 0
end

puts power_of_2?(8)   # => true
puts power_of_2?(12)  # => false
puts power_of_2?(16)  # => true
```

### Count set bits

```ruby
def count_bits(n)
  count = 0
  while n > 0
    count += n & 1
    n >>= 1
  end
  count
end

puts count_bits(7)   # => 3 (111)
puts count_bits(15)  # => 4 (1111)
puts count_bits(255) # => 8 (11111111)
```

### Swap bits

```ruby
def swap_bits(n)
  # swap even and odd bits
  even = n & 0xAAAAAAAA
  odd = n & 0x55555555
  return ((even >> 1) | (odd << 1))
end

puts swap_bits(0b1010).to_s(2)  # => "0101"
```

## کد این جلسه

`code/main.rb` — دمو bitwise operators.
