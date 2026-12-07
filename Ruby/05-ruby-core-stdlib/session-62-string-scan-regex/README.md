# جلسه ۶۲ — String#scan/regex deep dive

## اهداف یادگیری
- String#scan با complex patterns
- Named captures و backreferences
- Regex modifiers و flags
- String#match، String#[] با regex
- Regex performance tips
- Practical extraction patterns

## String#scan عمیق

```ruby
# scan با no captures — returns array of matches
text = "foo123bar456baz"
puts text.scan(/\d+/)  # => ["123", "456"]

# scan با single capture — returns array of captures
text = "name:John age:30 city:Tehran"
puts text.scan(/(\w+):/) { |m| m[0] }  # => ["name", "age", "city"]

# scan با multiple captures — returns array of arrays
text = "John:30:Tehran Mary:25:Isfahan"
puts text.scan(/(\w+):(\d+):(\w+)/)  # => [["John", "30", "Tehran"], ["Mary", "25", "Isfahan"]]

# scan با block — yields captures
text = "a1b2c3"
text.scan(/(\w)(\d)/) do |letter, digit|
  puts "#{letter} = #{digit}"
end
# => a = 1
# => b = 2
# => c = 3
```

## Named Captures

```ruby
# named captures with (?<name>pattern)
text = "2024-01-15 10:30:45 ERROR [auth] Login failed"

match = text.match(/(?<date>\d{4}-\d{2}-\d{2}) (?<time>\d{2}:\d{2}:\d{2}) (?<level>\w+) \[(?<source>\w+)\] (?<message>.+)/)

puts match[:date]    # => "2024-01-15"
puts match[:time]    # => "10:30:45"
puts match[:level]   # => "ERROR"
puts match[:source]  # => "auth"
puts match[:message] # => "Login failed"

# scan with named captures
logs = [
  "2024-01-15 10:30:45 ERROR [auth] Login failed",
  "2024-01-15 10:31:00 INFO [api] User logged in"
]

logs.each do |log|
  match = log.match(/(?<date>\d{4}-\d{2}-\d{2}) (?<time>\d{2}:\d{2}:\d{2}) (?<level>\w+) \[(?<source>\w+)\] (?<message>.+)/)
  puts "#{match[:level]} from #{match[:source]}: #{match[:message]}"
end
```

## Backreferences

```ruby
# backreference — match same text again
text = "hello hello"
puts text.match(/(\w+) \1/)  # => matches "hello hello"

# numbered backreferences
text = "John said 'hello' and Mary said 'hello'"
puts text.scan(/(\w+) said '(\w+)'/)  # => [["John", "hello"], ["Mary", "hello"]]

# backreference in substitution
text = "foo bar foo bar"
result = text.gsub(/(\w+) (\w+) \1 \2/) { "#{$2} #{$1} #{$1} #{$2}" }
puts result  # => "bar foo foo bar"
```

## Regex Modifiers و Flags

```ruby
# case-insensitive
t = "Hello WORLD"
puts t.match(/hello/i)  # => matches "Hello"
puts t.gsub(/world/i, "Ruby")  # => "Hello Ruby"

# multiline — ^ and $ match line boundaries
text = "line1\nline2\nline3"
puts text.scan(/^line\d$/m)  # => ["line1", "line2", "line3"]

# extended mode — ignore whitespace and comments
pattern = /\A\s*          # start of string, optional whitespace
          \w+              # word characters
          \s*              # optional whitespace
          \z/x            # end of string

# dotall — . matches newlines too
text = "line1\nline2"
puts text.match(/line1.line2/m)  # => matches

# combine modifiers
text = "Hello\nWorld"
puts text.match(/hello.world/im)  # => matches
```

## String#match و String#[]

```ruby
text = "2024-01-15 10:30:45 ERROR [auth] Login failed"

# match — returns MatchData or nil
match = text.match(/(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) (\w+)/)
puts match[0]  # => "2024-01-15 10:30:45 ERROR" (full match)
puts match[1]  # => "2024-01-15" (first capture)
puts match[2]  # => "10:30:45" (second capture)
puts match[3]  # => "ERROR" (third capture)
puts match[:date] if match.names.include?(:date)  # named capture

# [] with regex — returns first match or nil
puts text[/\d{4}-\d{2}-\d{2}/]  # => "2024-01-15"
puts text[/\d{2}:\d{2}:\d{2}/]  # => "10:30:45"
puts text[/\w+/]  # => "2024" (first word)

# []! — returns nil if no match
puts text[/xyz/]  # => nil
puts text[/xyz/]!.inspect  # => nil
```

## Practical Extraction Patterns

### Email Extraction

```ruby
text = "Contact: john@example.com or mary@test.org for info"
emails = text.scan(/[\w.]+@[\w.]+\.\w+/)
puts emails  # => ["john@example.com", "mary@test.org"]

# with named captures
text = "From: john@example.com To: mary@test.org"
match = text.match(/From: (?<from>[\w.]+@[\w.]+\.\w+) To: (?<to>[\w.]+@[\w.]+\.\w+)/)
puts "From: #{match[:from]}"
puts "To: #{match[:to]}"
```

### URL Parsing

```ruby
text = "Visit https://example.com/path?query=1 or http://test.org/page"
urls = text.scan(/https?:\/\/[^\s]+/)
puts urls  # => ["https://example.com/path?query=1", "http://test.org/page"]

# extract components
url = "https://example.com/path?query=1"
match = url.match(%r{(?<protocol>https?)://(?<host>[^/]+)(?<path>/[^?]*)?(?<query>\?.*)?})
puts "protocol: #{match[:protocol]}"
puts "host: #{match[:host]}"
puts "path: #{match[:path]}"
puts "query: #{match[:query]}"
```

### Log Parsing

```ruby
logs = [
  "2024-01-15 10:30:45 ERROR [auth] Login failed for user john",
  "2024-01-15 10:31:00 INFO [api] GET /users 200",
  "2024-01-15 10:31:15 WARN [cache] Cache miss for key user:123"
]

pattern = /(?<date>\d{4}-\d{2}-\d{2}) (?<time>\d{2}:\d{2}:\d{2}) (?<level>\w+) \[(?<source>\w+)\] (?<message>.+)/

logs.each do |log|
  match = log.match(pattern)
  puts "#{match[:date]} #{match[:time]} [#{match[:level]}] #{match[:source]}: #{match[:message]}"
end
```

### CSV-like Parsing

```ruby
text = "name,age,city\nJohn,30,Tehran\nMary,25,Isfahan"

text.each_line do |line|
  fields = line.strip.split(",")
  puts "#{fields[0]} is #{fields[1]} from #{fields[2]}"
end
```

## Regex Performance Tips

```ruby
# 1. Use anchors when possible
text = "hello world"
puts text.match(/\Ahello/)  # faster than /hello/

# 2. Use character classes instead of alternation
text = "abc123def"
puts text.scan(/[a-z]+|[0-9]+/)  # slower
puts text.scan(/[a-z0-9]+/)      # faster

# 3. Avoid catastrophic backtracking
# BAD: /(a+)+$/ on "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaX"
# GOOD: /a+$/ or use possessive quantifiers (not in Ruby)

# 4. Use non-capturing groups when you don't need captures
text = "hello world"
puts text.match(/(?:hello|world)/)  # non-capturing
puts text.match(/(hello|world)/)   # capturing (slower)

# 5. Precompile regex for repeated use
EMAIL_REGEX = /[\w.]+@[\w.]+\.\w+/.freeze
texts = ["john@example.com", "mary@test.org"]
texts.each { |t| puts t.match(EMAIL_REGEX) }
```

## کد این جلسه

`code/main.rb` — دمو String#scan و regex deep dive.
