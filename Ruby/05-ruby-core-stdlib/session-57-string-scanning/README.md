# جلسه ۵۷ — String scanning و sub/gsub عمیق

## اهداف یادگیری
- sub و gsub با replacement blocks
- String#scan با captures
- String#split و partition
- Chomp و strip عمیق
- String mutation vs non-mutation
- Practical text processing patterns

## sub و gsub

```ruby
text = "Hello World"

# sub — first occurrence only
result = text.sub("World", "Ruby")
puts result  # => "Hello Ruby"

# gsub — all occurrences
text = "hello hello hello"
result = text.gsub("hello", "hi")
puts result  # => "hi hi hi"

# with regex
text = "2024-01-15"
result = text.sub(/(\d+)-(\d+)-(\d+)/) { "#{$3}/#{$2}/#{$1}" }
puts result  # => "15/01/2024"

# gsub with block
greeting = "Hello John, Hello Mary"
result = greeting.gsub(/Hello (\w+)/) { "Hi #{$1}!" }
puts result  # => "Hi John!, Hi Mary!"

# gsub with hash replacement
colors = { "red" => "قرمز", "blue" => "آبی", "green" => "سبز" }
text = "red blue green yellow"
result = text.gsub(/\w+/) { |match| colors[match] || match }
puts result  # => "قرمز آبی سبز yellow"
```

## scan با Captures

```ruby
text = "Name: John, Age: 30, City: Tehran"

# extract all matches
matches = text.scan(/Name: (\w+), Age: (\d+), City: (\w+)/)
puts matches  # => [["John", "30", "Tehran"]]

# extract single captures
names = text.scan(/(\w+):/) { |m| m[0] }
puts names  # => ["Name", "Age", "City"]

# extract all words
words = text.scan(/\w+/)
puts words  # => ["Name", "John", "Age", "30", "City", "Tehran"]

# extract emails
text = "Contact: john@example.com or mary@test.org"
emails = text.scan(/[\w.]+@[\w.]+/)
puts emails  # => ["john@example.com", "mary@test.org"]

# extract with multiple captures
log = "2024-01-15 10:30:45 ERROR something failed"
matches = log.scan(/(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) (\w+) (.+)/)
puts matches  # => [["2024-01-15", "10:30:45", "ERROR", "something failed"]]
```

## split و partition

```ruby
text = "one,two,three,four"

# split by delimiter
parts = text.split(",")
puts parts  # => ["one", "two", "three", "four"]

# split with limit
text = "a,b,c,d,e"
parts = text.split(",", 3)
puts parts  # => ["a", "b", "c,d,e"]

# split by regex
text = "one two\tthree\nfour"
parts = text.split(/\s+/)
puts parts  # => ["one", "two", "three", "four"]

# partition — splits at first match
text = "Hello World Ruby"
before, match, after = text.partition("World")
puts before  # => "Hello "
puts match   # => "World"
puts after   # => " Ruby"

# rpartition — splits at last match
text = "one two three two four"
before, match, after = text.rpartition("two")
puts before  # => "one two three "
puts match   # => "two"
puts after   # => " four"
```

## Chomp و Strip

```ruby
# chomp — remove record separator
text = "Hello\n"
puts text.chomp  # => "Hello"

text = "Hello\r\n"
puts text.chomp  # => "Hello"

# chomp! — modify in place
text = "Hello\n"
text.chomp!
puts text  # => "Hello"

# strip — remove leading/trailing whitespace
text = "  Hello World  "
puts text.strip  # => "Hello World"

# lstrip — remove leading only
puts text.lstrip  # => "Hello World  "

# rstrip — remove trailing only
puts text.rstrip  # => "  Hello World"

# strip variants
puts "  Hello  ".strip  # => "Hello"
puts "\tHello\n".strip  # => "Hello"
```

## String Mutation vs Non-Mutation

```ruby
text = "Hello"

# non-mutating (returns new string)
result = text.upcase
puts result  # => "HELLO"
puts text    # => "Hello" (unchanged)

# mutating (modifies original)
text.upcase!
puts text  # => "HELLO"

# other mutating methods
text = "hello"
text << " world"  # append
text.sub!("world", "Ruby")
text.gsub!(/o/, "0")
puts text  # => "hell0 Ruby"

# careful with mutating methods
name = "John"
upcased = name.upcase!
puts name     # => "JOHN" (mutated!)
puts upcased  # => "JOHN"
```

## Practical Text Processing

### CSV-like Parsing

```ruby
line = "John,Doe,30,Tehran"
fields = line.split(",")
name = "#{fields[0]} #{fields[1]}"
age = fields[2].to_i
city = fields[3]
puts "#{name}, #{age}, #{city}"
```

### Log Parsing

```ruby
log_line = "2024-01-15 10:30:45 ERROR [auth] Login failed for user john"

# extract timestamp
timestamp = log_line[/\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/]

# extract level
level = log_line[/\b(ERROR|WARN|INFO|DEBUG)\b/]

# extract message
message = log_line.sub(/^\S+ \S+ \w+ \[\w+\] /, "")

puts "Timestamp: #{timestamp}"
puts "Level: #{level}"
puts "Message: #{message}"
```

### Text Cleanup

```ruby
def clean_text(text)
  text.strip
      .gsub(/\s+/, " ")      # normalize whitespace
      .gsub(/[.!?]+/, ".")   # normalize punctuation
      .sub(/^./) { |c| c.upcase }  # capitalize first letter
end

puts clean_text("  hello   world!!!  ")  # => "Hello world."
```

## کد این جلسه

`code/main.rb` — دمو string scanning و sub/gsub.
