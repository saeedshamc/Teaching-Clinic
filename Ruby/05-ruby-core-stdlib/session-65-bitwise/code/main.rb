# جلسه ۶۵ — Bitwise Demo
puts "=== Bitwise ==="

# Bitwise operators
puts "\n--- Bitwise Operators ---"
puts "5 & 3: #{5 & 3}"
puts "12 & 10: #{12 & 10}"
puts "5 | 3: #{5 | 3}"
puts "12 | 10: #{12 | 10}"
puts "5 ^ 3: #{5 ^ 3}"
puts "12 ^ 10: #{12 ^ 10}"
puts "~5: #{~5}"
puts "~0: #{~0}"
puts "1 << 4: #{1 << 4}"
puts "5 << 2: #{5 << 2}"
puts "16 >> 4: #{16 >> 4}"
puts "20 >> 2: #{20 >> 2}"

# Binary representation
puts "\nBinary representation:"
puts "5: #{5.to_s(2)}"
puts "3: #{3.to_s(2)}"
puts "7: #{7.to_s(2)}"
puts "255: #{255.to_s(2)}"
puts "256: #{256.to_s(2)}"

# Bit flags
puts "\n--- Bit Flags ---"
READ = 1 << 0
WRITE = 1 << 1
EXECUTE = 1 << 2

permissions = READ | WRITE
puts "permissions: #{permissions}"
puts "has read: #{(permissions & READ) != 0}"
puts "has write: #{(permissions & WRITE) != 0}"
puts "has execute: #{(permissions & EXECUTE) != 0}"

permissions |= EXECUTE
puts "after add execute: #{permissions}"

permissions &= ~EXECUTE
puts "after remove execute: #{permissions}"

permissions ^= WRITE
puts "after toggle write: #{permissions}"

# File permissions
puts "\n--- File Permissions ---"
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
puts "Permissions: #{FilePermissions.to_string(perms)}"
puts "Can read: #{FilePermissions.can_read?(perms)}"
puts "Can write: #{FilePermissions.can_write?(perms)}"
puts "Can execute: #{FilePermissions.can_execute?(perms)}"

# Feature flags
puts "\n--- Feature Flags ---"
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

puts "Dark mode: #{flags.dark_mode?}"
puts "Beta features: #{flags.beta_features?}"
puts "Debug mode: #{flags.debug_mode?}"

# Color flags
puts "\n--- Color Flags ---"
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

  def self.from_hex(hex)
    hex = hex.gsub("#", "")
    r = hex[0, 2].to_i(16)
    g = hex[2, 2].to_i(16)
    b = hex[4, 2].to_i(16)
    new(r, g, b)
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

# Bit manipulation patterns
puts "\n--- Bit Manipulation Patterns ---"
def power_of_2?(n)
  n > 0 && (n & (n - 1)) == 0
end

puts "8 power of 2: #{power_of_2?(8)}"
puts "12 power of 2: #{power_of_2?(12)}"
puts "16 power of 2: #{power_of_2?(16)}"

def count_bits(n)
  count = 0
  while n > 0
    count += n & 1
    n >>= 1
  end
  count
end

puts "bits in 7: #{count_bits(7)}"
puts "bits in 15: #{count_bits(15)}"
puts "bits in 255: #{count_bits(255)}"

def swap_bits(n)
  even = n & 0xAAAAAAAA
  odd = n & 0x55555555
  (even >> 1) | (odd << 1)
end

puts "swap 1010: #{swap_bits(0b1010).to_s(2)}"

puts "\nSESSION65-OK"
