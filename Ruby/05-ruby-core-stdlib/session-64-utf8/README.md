# جلسه ۶۴ — utf8

## اهداف یادگیری
- UTF-8 encoding در Ruby
- utf8 library functions
- String encoding و transcoding
- Unicode handling
- Practical i18n patterns
- Common encoding issues

## UTF-8 Basics

```ruby
# Ruby strings are UTF-8 by default
str = "Hello"
puts str.encoding  # => #<Encoding:UTF-8>

# UTF-8 string with multibyte characters
str = "سلام دنیا"
puts str
puts str.length   # => 9 (characters, not bytes)
puts str.bytesize # => 17 (bytes)

# force encoding
str = "hello".dup.force_encoding("UTF-8")
puts str.encoding
```

## utf8 Library

```ruby
require 'utf8'

# utf8 library provides utilities for UTF-8 handling
# Note: In Ruby 3.x, most UTF-8 functions are built-in

str = "سلام دنیا"

# character length
puts str.length  # => 9

# byte length
puts str.bytesize  # => 17

# iterate characters
str.each_char do |char|
  puts char
end

# iterate codepoints
str.each_codepoint do |cp|
  puts cp  # => 1587, 1575, 1604, 1575, ...
end
```

## String Encoding و Transcoding

```ruby
# encoding detection
str = "hello"
puts str.encoding  # => #<Encoding:UTF-8>

# force encoding
str = "hello".dup.force_encoding("ISO-8859-1")
puts str.encoding  # => #<Encoding:ISO-8859-1>

# transcode to UTF-8
str = "café".dup.force_encoding("ISO-8859-1")
utf8_str = str.encode("UTF-8")
puts utf8_str  # => "café"
puts utf8_str.encoding  # => #<Encoding:UTF-8>

# encode with options
str = "hello".encode("UTF-16")
puts str.encoding  # => #<Encoding:UTF-16LE>

# encode back to UTF-8
utf8 = str.encode("UTF-8")
puts utf8
```

## Unicode Handling

```ruby
# Unicode normalization (built into String since Ruby 2.2)
str1 = "café"  # composed
str2 = "cafe\u0301"  # decomposed (e + combining accent)

puts str1 == str2  # => false (different normalization)
puts str1.unicode_normalize(:nfc) == str2.unicode_normalize(:nfc)  # => true

# case conversion with Unicode
str = "HELLO WORLD"
puts str.downcase  # => "hello world"

str = "ß"  # German sharp s
puts str.upcase   # => "SS"
puts str.downcase # => "ß"

# grapheme clusters
str = "👨‍👩‍👧‍👦"  # family emoji (multiple codepoints)
puts str.length  # => 7 (codepoints)
puts str.grapheme_clusters.length  # => 1 (grapheme cluster)
puts str[0]  # => "👨" (first codepoint)
puts str.grapheme_clusters[0]  # => "👨‍👩‍👧‍👦" (full emoji)
```

## Practical i18n Patterns

### String Truncation

```ruby
# truncate by characters, not bytes
def truncate(str, length, omission = "...")
  return str if str.length <= length

  str[0, length - omission.length] + omission
end

str = "سلام دنیا این یک متن طولانی است"
puts truncate(str, 20)  # => "سلام دنیا این یک م..."
puts truncate(str, 20, "…")  # => "سلام دنیا این یک متن…"
```

### Word Wrapping

```ruby
def word_wrap(str, width)
  words = str.split(/\s+/)
  lines = []
  current_line = ""

  words.each do |word|
    if current_line.empty?
      current_line = word
    elsif current_line.length + 1 + word.length <= width
      current_line += " " + word
    else
      lines << current_line
      current_line = word
    end
  end

  lines << current_line unless current_line.empty?
  lines
end

str = "سلام دنیا این یک متن برای تست word wrap است"
puts word_wrap(str, 20)
```

### String Comparison

```ruby
# Unicode-aware comparison
str1 = "café"
str2 = "cafe"

puts str1 == str2  # => false
puts str1 <=> str2  # => 1 (café > cafe)

# case-insensitive comparison
puts str1.downcase == str2.downcase  # => false (é != e)

# normalized comparison
puts str1.unicode_normalize(:nfc) == str2.unicode_normalize(:nfc)  # => false
```

## Common Encoding Issues

```ruby
# Issue 1: Invalid byte sequence
str = "hello\xFFworld"  # invalid UTF-8
begin
  puts str.upcase
rescue ArgumentError => e
  puts "Error: #{e.message}"
end

# Issue 2: Encoding mismatch
str1 = "hello".encode("UTF-8")
str2 = "world".encode("ISO-8859-1")

begin
  puts str1 + str2
rescue Encoding::CompatibilityError => e
  puts "Error: #{e.message}"
end

# Issue 3: Mojibake (garbled text)
str = "café".encode("ISO-8859-1").encode("UTF-8")
puts str  # => "cafÃ©" (mojibake)

# Fix: encode back to original encoding first
str = "café".encode("ISO-8859-1").encode("UTF-8", invalid: :replace, undef: :replace)
puts str  # => "café" or "caf?"
```

## File Encoding

```ruby
# read file with specific encoding
content = File.read("file.txt", encoding: "UTF-8")
puts content.encoding

# write file with specific encoding
File.write("file.txt", "سلام دنیا", encoding: "UTF-8")

# read with BOM detection
content = File.read("file.txt", mode: "rb")
if content.start_with?("\xEF\xBB\xBF")
  content = content[3..-1]  # remove BOM
end
puts content.force_encoding("UTF-8")
```

## کد این جلسه

`code/main.rb` — دمو UTF-8 handling.
