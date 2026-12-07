# جلسه ۴ — Types: nil، boolean، Integer، Float

## اهداف یادگیری
- انواع دادهٔ اصلی Ruby
- `nil` و truthiness
- Integer و Float
- type checking با `.class` و `is_a?`
- conversion بین types

## انواع اصلی

| Type | مثال | Class |
|---|---|---|
| nil | `nil` | NilClass |
| boolean | `true`, `false` | TrueClass, FalseClass |
| integer | `42`, `-7`, `0` | Integer |
| float | `3.14`, `-0.5` | Float |
| string | `"hello"` | String |
| symbol | `:name` | Symbol |
| array | `[1,2,3]` | Array |
| hash | `{a: 1}` | Hash |

## nil — Nothing

```ruby
x = nil
puts x.inspect   # => nil
puts x.nil?      # => true
puts x.class     # => NilClass
```

### Truthiness در Ruby

فقط `nil` و `false` falsy هستند — بقیه truthy:

```ruby
if nil then puts "yes" end      # اجرا نمی‌شود
if false then puts "yes" end    # اجرا نمی‌شود
if 0 then puts "yes" end        # اجرا می‌شود! (0 truthy در Ruby)
if "" then puts "yes" end       # اجرا می‌شود! (empty string truthy)
if [] then puts "yes" end       # اجرا می‌شود! (empty array truthy)
```

این با زبان‌ها متفاوت است — در Ruby فقط `nil` و `false` false هستند.

## Integer

```ruby
# literal forms
puts 42          # decimal
puts 0xFF        # hex => 255
puts 0b1010      # binary => 10
puts 0o777       # octal => 511
puts 1_000_000   # underscores => 1000000

# methods
puts 42.class          # => Integer
puts 42.even?          # => true
puts 42.odd?           # => false
puts 42.abs            # => 42
puts (-42).abs         # => 42
puts 42.gcd(18)        # => 6 (greatest common divisor)
puts 42.lcm(18)        # => 126 (least common multiple)

# bit operations
puts 5 & 3   # => 1 (AND)
puts 5 | 3   # => 7 (OR)
puts 5 ^ 3   # => 6 (XOR)
puts 5 << 1  # => 10 (left shift)
puts 5 >> 1  # => 2 (right shift)
```

## Float

```ruby
pi = 3.14159
puts pi.class       # => Float
puts pi.round(2)    # => 3.14
puts pi.ceil        # => 4
puts pi.floor       # => 3
puts pi.to_i        # => 3 (to integer)

# special values
puts (1.0/0)        # => Infinity
puts (-1.0/0)       # => -Infinity
puts (0.0/0)        # => NaN

# comparison
puts 1.0 == 1       # => true (numeric comparison)
```

## Type Checking

```ruby
x = 42
puts x.class          # => Integer
puts x.is_a?(Integer) # => true
puts x.is_a?(Numeric) # => true (Integer < Numeric)
puts x.is_a?(String)  # => false
puts x.kind_of?(Integer) # => true (alias for is_a?)
```

## Conversion

```ruby
# to_s — to string
puts 42.to_s         # => "42"
puts 3.14.to_s       # => "3.14"
puts nil.to_s        # => ""
puts true.to_s       # => "true"

# to_i — to integer
puts "42".to_i       # => 42
puts "3.14".to_i     # => 3
puts "abc".to_i      # => 0

# to_f — to float
puts "3.14".to_f     # => 3.14
puts "42".to_f       # => 42.0
puts 42.to_f         # => 42.0

# to_sym — to symbol
puts "hello".to_sym  # => :hello

# Integer() / Float() — strict conversion
begin
  Integer("abc")
rescue ArgumentError => e
  puts "Error: #{e.message}"
end
```

## Numeric Operations

```ruby
# Integer division vs float division
a = 10 / 3      # => 3 (integer division)
b = 10.0 / 3    # => 3.333... (float division)
c = 10 / 3.0    # => 3.333...

# modulo
puts 10 % 3     # => 1

# power
puts 2 ** 10    # => 1024

# division by zero
begin
  1 / 0
rescue ZeroDivisionError => e
  puts "Error: #{e.message}"
end
```

## Range Objects

```ruby
# ranges (covered in session 14)
(1..5).each { |i| puts i }
```

## کد این جلسه

`code/main.rb` — دمو types.
