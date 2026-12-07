# جلسه ۱۷ — Regex

## اهداف یادگیری
- Regex syntax و literal
- Match operators (=~, !~)
- Capture groups و backreferences
- String methods with regex
- Named captures
- Practical use cases

## Regex Literal و Methods

```ruby
# regex literal
pattern = /hello/
pattern = /hello/i    # case insensitive
pattern = /hello/m    # multiline (. matches \n)
pattern = /hello/x    # extended (ignore whitespace)

# Regexp.new
pattern = Regexp.new("hello")
pattern = Regexp.new("hello", Regexp::IGNORECASE)

# match operators
"hello" =~ /hello/    # => 0 (match position) or nil
"hello" !~ /hello/   # => false (no match)
"hello" =~ /world/   # => nil

# match? method (faster, no globals)
"hello".match?(/hello/)  # => true
"hello".match?(/world/)  # => false
```

## String Methods with Regex

```ruby
text = "Hello World 123"

# match
match = text.match(/World/)
match[0]      # => "World"
match.begin(0) # => 6 (start position)
match.end(0)   # => 11 (end position)

# scan — find all matches
"hello world".scan(/\w+/)  # => ["hello", "world"]
"2024-01-15".scan(/\d+/)   # => ["2024", "01", "15"]

# gsub — replace all
"hello world".gsub(/o/, "0")  # => "hell0 w0rld"
"hello".gsub(/l/, "L")        # => "heLLo"

# sub — replace first
"hello".sub(/l/, "L")  # => "heLlo"

# split
"a,b,c".split(/,/)  # => ["a", "b", "c"]
"a1b2c3".split(/\d/)  # => ["a", "b", "c"]

# test
"hello".test(/l+/)  # => true
```

## Capture Groups

```ruby
# numbered captures
match = "2024-01-15".match(/(\d{4})-(\d{2})-(\d{2})/)
match[0]  # => "2024-01-15" (full match)
match[1]  # => "2024" (first group)
match[2]  # => "01" (second group)
match[3]  # => "15" (third group)
match.captures  # => ["2024", "01", "15"]

# named captures
match = "John Doe".match(/(?<first>\w+)\s+(?<last>\w+)/)
match[:first]   # => "John"
match[:last]    # => "Doe"
match["first"]  # => "John"
match.named_captures  # => {"first"=>"John", "last"=>"Doe"}

# backreferences
match = "hello hello".match(/(\w+)\s+\1/)
match[0]  # => "hello hello" (backreference \1)
```

## Common Patterns

```ruby
# email (simplified)
email_pattern = /\A[\w+\-.]+@[a-z\d\-]+(\.[a-z\d\-]+)*\.[a-z]+\z/i
"user@example.com".match?(email_pattern)  # => true

# phone (US format)
phone_pattern = /\A\d{3}-\d{3}-\d{4}\z/
"123-456-7890".match?(phone_pattern)  # => true

# URL
url_pattern = %r{\Ahttps?://[\w\-]+(\.[\w\-]+)+(/.*)?\z}
"https://example.com/path".match?(url_pattern)  # => true

# date (YYYY-MM-DD)
date_pattern = /\A\d{4}-\d{2}-\d{2}\z/
"2024-01-15".match?(date_pattern)  # => true

# IP address
ip_pattern = /\A\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\z/
"192.168.1.1".match?(ip_pattern)  # => true
```

## Regex Flags

```ruby
# case insensitive
"Hello".match?(/hello/i)  # => true

# multiline (. matches \n)
"hello\nworld".match?(/hello.world/m)  # => true

# extended (ignore whitespace and comments)
pattern = /hello  # match hello
            world/x
"hello world".match?(pattern)  # => true

# dotall (. matches \n)
"hello\nworld".match?(/hello.world/m)  # => true
```

## Lookahead/Lookbehind

```ruby
# positive lookahead
"hello world".match?(/hello(?=\s)/)  # => true
"hello world".match?(/hello(?=\w)/)  # => false

# negative lookahead
"hello world".match?(/hello(?!\s)/)  # => false
"hello world".match?(/hello(?!\w)/)  # => true

# positive lookbehind
"hello world".match?(/(?<=hello)\sworld/)  # => true

# negative lookbehind
"hello world".match?(/(?<!hello)\sworld/)  # => false
```

## Practical Use Cases

```ruby
# extract data
text = "Name: John, Age: 30, City: New York"
name = text[/Name: (\w+)/, 1]  # => "John"
age = text[/Age: (\d+)/, 1]    # => "30"

# validate input
email = "user@example.com"
if email.match?(/\A[\w+\-.]+@[a-z\d\-]+(\.[a-z\d\-]+)*\.[a-z]+\z/i)
  puts "Valid email"
else
  puts "Invalid email"
end

# sanitize
text = "Hello <script>alert('xss')</script> World"
clean = text.gsub(/<[^>]+>/, "")  # => "Hello  World"

# parse log
log = "2024-01-15 10:30:45 ERROR Something failed"
match = log.match(/(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) (\w+) (.*)/)
puts "Date: #{match[1]}"
puts "Time: #{match[2]}"
puts "Level: #{match[3]}"
puts "Message: #{match[4]}"
```

## Performance Tips

```ruby
# use match? instead of =~ for boolean checks (no global variables)
# use anchored patterns (^...$ or \A...\z) for validation
# avoid catastrophic backtracking with nested quantifiers

# bad — can cause catastrophic backtracking
/(a+)+b/ =~ "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaac"

# good — use possessive quantifiers or atomic groups
/(?>a+)b/ =~ "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaac"

# or use timeout for complex patterns
require 'timeout'
Timeout.timeout(1) { "text".match?(/complex_pattern/) }
```

## کد این جلسه

`code/main.rb` — دمو regex.
