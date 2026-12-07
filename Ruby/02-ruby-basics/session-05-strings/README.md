# جلسه ۵ — Strings و Interpolation

## اهداف یادگیری
- String literals و interpolation
- String methods
- String comparison و searching
- String mutation vs non-mutation
- Heredocs و %w
- Encoding

## String Literals

```ruby
# single quotes — literal, no interpolation
name = 'Alice'
puts 'Hello, #{name}'   # => Hello, #{name}

# double quotes — interpolation
puts "Hello, #{name}"   # => Hello, Alice

# alternative delimiters
%q{single quotes}     # => "single quotes"
%Q{double "quotes"}    # => double "quotes"
%(also double)         # => also double

# word arrays
words = %w[hello world ruby]
puts words.inspect     # => ["hello", "world", "ruby"]

# symbol arrays
symbols = %i[hello world ruby]
puts symbols.inspect   # => [:hello, :world, :ruby]
```

## Interpolation

```ruby
name = "Alice"
age = 30

puts "Name: #{name}, Age: #{age}"
puts "Name: #{name.upcase}"
puts "Calculation: #{10 + 5}"
puts "Time: #{Time.now}"

# complex expressions
puts "#{name.length} characters"
puts "#{[1,2,3].map { |x| x * 2 }.inspect}"

# nested interpolation
x = 10
puts "#{x > 5 ? "big" : "small"}"
```

## String Methods

### Case
```ruby
"hello".upcase      # => "HELLO"
"WORLD".downcase    # => "world"
"Hello World".capitalize  # => "Hello world"
"hello".swapcase    # => "HELLO"
```

### Whitespace
```ruby
"  hello  ".strip    # => "hello"
"  hello  ".lstrip   # => "hello  "
"  hello  ".rstrip   # => "  hello"
"a\nb\nc".chomp      # => "a\nb"
"a\nb\nc".chop       # => "a\nb"
```

### Search
```ruby
"hello world".include?("world")   # => true
"hello".start_with?("he")         # => true
"hello".end_with?("lo")           # => true
"hello world".index("world")      # => 6
"hello world".rindex("o")         # => 7
```

### Substitution
```ruby
"hello world".sub("world", "Ruby")    # => "hello Ruby" (first only)
"hello world".gsub("o", "0")          # => "hell0 w0rld" (all)
"hello".tr("el", "ip")                # => "hippo"
```

### Split & Join
```ruby
"a,b,c".split(",")        # => ["a", "b", "c"]
"a b  c".split            # => ["a", "b", "c"] (whitespace)
["a", "b", "c"].join(",") # => "a,b,c"
["a", "b"].join           # => "ab"
```

### Length & Iteration
```ruby
"hello".length    # => 5
"hello".size      # => 5
"hello".empty?    # => false
"".empty?         # => true
"hello".chars     # => ["h", "e", "l", "l", "o"]
"hello".lines     # => ["hello"]
```

## String Comparison

```ruby
"apple" < "banana"   # => true
"apple" == "apple"   # => true
"apple" != "banana"  # => true
"abc" <=> "abd"      # => -1
"abc" <=> "abc"      # => 0
"abd" <=> "abc"      # => 1
```

## Mutation vs Non-Mutation

```ruby
# non-mutating (returns new string)
s = "hello"
s2 = s.upcase
puts s    # => "hello" (unchanged)
puts s2   # => "HELLO"

# mutating (changes original)
s = "hello"
s.upcase!  # bang method modifies in place
puts s    # => "HELLO"

# careful with frozen strings
# frozen_string_literal: true
s = "hello"
# s << " world"  # FrozenError!
```

## Heredocs

```ruby
# basic heredoc
text = <<~TEXT
  This is a
  multi-line
  string
TEXT
puts text
# => This is a
#    multi-line
#    string

# squiggly heredoc removes indentation
code = <<~RUBY
  def hello
    puts "Hello"
  end
RUBY

# heredoc with interpolation
name = "World"
greeting = <<~MSG
  Hello, #{name}!
  Welcome to Ruby.
MSG
puts greeting

# heredoc without interpolation (single-quoted identifier)
raw = <<'RAW'
No #{interpolation} here
RAW
```

## Encoding

```ruby
"hello".encoding        # => #<Encoding:UTF-8>
"hello".valid_encoding? # => true

# force encoding
str = "café".force_encoding("UTF-8")
puts str.encoding
```

## Performance Tips

```ruby
# avoid string concatenation in loops
# bad
result = ""
1000.times { result += "x" }

# good
result = +""  # mutable string
1000.times { result << "x" }
# or
result = []
1000.times { result << "x" }
result = result.join
```

## کد این جلسه

`code/main.rb` — دمو strings.
