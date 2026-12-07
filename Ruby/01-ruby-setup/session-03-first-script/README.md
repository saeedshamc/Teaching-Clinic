# جلسه ۳ — اولین اسکریپت و irb

## اهداف یادگیری
- ساخت و اجرای فایل `.rb`
- استفاده از `irb` برای experimentation
- `puts`، `print`، `p`، `pp`
- shebang و executable scripts
- comment conventions

## ساخت اولین اسکریپت

```bash
# ساخت فایل
nano hello.rb

# یا با echo
echo 'puts "Hello, World!"' > hello.rb

# اجرا
ruby hello.rb
```

## خروجی و چاپ

```ruby
puts "Hello"      # چاپ + newline
print "Hello"     # چاپ بدون newline
p "Hello"         # inspect — برای debugging
pp [1,2,3]        # pretty print
```

```ruby
puts "Hello"        # => Hello
print "World"       # => World (no newline)
puts "!"            # => !

p "string"          # => "string" (with quotes)
p [1, 2, 3]         # => [1, 2, 3]
p({a: 1})           # => {:a=>1}

pp {user: {name: "Ali", age: 30}}
# => {:user=>{:name=>"Ali", :age=>30}}
```

## irb — Interactive Ruby

```bash
irb
```

```ruby
irb(main):001:0> 1 + 1
=> 2
irb(main):002:0> "hello".upcase
=> "HELLO"
irb(main):003:0> [1,2,3].each { |x| puts x * 2 }
2
4
6
=> [1, 2, 3]
irb(main):004:0> exit
```

### irb helpers

```ruby
irb(main):001:0> ls           # list methods/variables
irb(main):002:0> ls String    # list String methods
irb(main):003:0> show-source Array#map  # show source code
irb(main):004:0> h 1+1        # history
irb(main):005:0> history      # show history
irb(main):006:0> edit         # edit in editor
irb(main):007:0> measure { sleep 1 }  # benchmark
irb(main):008:0> whereami     # show current file/line
```

## Shebang — Executable Scripts

```ruby
#!/usr/bin/env ruby
puts "This is an executable script"
```

```bash
chmod +x script.rb
./script.rb
```

## Comments

```ruby
# Single line comment

=begin
Multi-line comment
This is a block comment
=end

# Inline comment
puts "Hello" # this prints Hello
```

## Variables و Types

```ruby
# Local variables
name = "Alice"
age = 30

# Constants (start with uppercase)
MAX_SIZE = 100

# Instance variables (start with @)
@count = 0

# Class variables (start with @@)
@@total = 0

# Global variables (start with $)
$debug = true
```

## Strings — چند روش

```ruby
# Single quotes — no interpolation
name = 'Alice'
puts 'Hello, #{name}'  # => Hello, #{name}

# Double quotes — interpolation
puts "Hello, #{name}"  # => Hello, Alice

# Heredoc
text = <<~TEXT
  This is a
  multi-line
  string
TEXT
puts text

# %w for word arrays
words = %w[hello world ruby]
puts words.inspect  # => ["hello", "world", "ruby"]
```

## Numbers

```ruby
integer = 42
float = 3.14159
big = 1_000_000  # underscores for readability
hex = 0xFF
binary = 0b1010
octal = 0o777

puts integer.class  # => Integer
puts float.class    # => Float
```

## Basic Operations

```ruby
# Arithmetic
puts 10 + 5    # => 15
puts 10 - 5    # => 5
puts 10 * 5    # => 50
puts 10 / 5    # => 2 (integer division)
puts 10.0 / 5  # => 2.0 (float division)
puts 10 % 3    # => 1 (modulo)
puts 2 ** 3    # => 8 (exponent)

# String concatenation
first = "Hello"
last = "World"
puts "#{first} #{last}"  # => Hello World
puts first + " " + last  # => Hello World

# Comparison
puts 5 > 3     # => true
puts 5 == 5    # => true
puts "a" < "b" # => true
```

## کد این جلسه

`code/main.rb` — نمونهٔ کامل.
`code/hello.rb` — اسکریپت ساده.
