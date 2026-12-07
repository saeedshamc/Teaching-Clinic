# جلسه ۱۷ — Regex Demo
puts "=== Regex Demo ==="

# Basic regex
puts "\n--- Basic Regex ---"
puts "hello" =~ /hello/    # => 0
puts "hello" !~ /hello/   # => false
puts "hello" =~ /world/   # => nil
puts "hello".match?(/hello/)  # => true
puts "hello".match?(/world/)  # => false

# String methods with regex
puts "\n--- String Methods ---"
text = "Hello World 123"
match = text.match(/World/)
puts "Match: #{match[0]}"
puts "Begin: #{match.begin(0)}"
puts "End: #{match.end(0)}"

puts "scan: #{"hello world".scan(/\w+/).inspect}"
puts "scan dates: #{"2024-01-15".scan(/\d+/).inspect}"
puts "gsub: #{"hello world".gsub(/o/, "0")}"
puts "sub: #{"hello".sub(/l/, "L")}"
puts "split: #{"a,b,c".split(/,/).inspect}"
puts "split digits: #{"a1b2c3".split(/\d/).inspect}"

# Capture groups
puts "\n--- Capture Groups ---"
match = "2024-01-15".match(/(\d{4})-(\d{2})-(\d{2})/)
puts "Full match: #{match[0]}"
puts "Year: #{match[1]}"
puts "Month: #{match[2]}"
puts "Day: #{match[3]}"
puts "Captures: #{match.captures.inspect}"

# Named captures
puts "\n--- Named Captures ---"
match = "John Doe".match(/(?<first>\w+)\s+(?<last>\w+)/)
puts "First: #{match[:first]}"
puts "Last: #{match[:last]}"
puts "Named captures: #{match.named_captures.inspect}"

# Backreferences
puts "\n--- Backreferences ---"
match = "hello hello".match(/(\w+)\s+\1/)
puts "Backreference match: #{match[0]}"

# Common patterns
puts "\n--- Common Patterns ---"
email_pattern = /\A[\w+\-.]+@[a-z\d\-]+(\.[a-z\d\-]+)*\.[a-z]+\z/i
puts "Email valid: #{"user@example.com".match?(email_pattern)}"
puts "Email invalid: #{"invalid".match?(email_pattern)}"

phone_pattern = /\A\d{3}-\d{3}-\d{4}\z/
puts "Phone valid: #{"123-456-7890".match?(phone_pattern)}"
puts "Phone invalid: #{"1234567890".match?(phone_pattern)}"

date_pattern = /\A\d{4}-\d{2}-\d{2}\z/
puts "Date valid: #{"2024-01-15".match?(date_pattern)}"
puts "Date invalid: #{"15/01/2024".match?(date_pattern)}"

# Regex flags
puts "\n--- Regex Flags ---"
puts "Case insensitive: #{"Hello".match?(/hello/i)}"
puts "Multiline: #{"hello\nworld".match?(/hello.world/m)}"

# Lookahead/Lookbehind
puts "\n--- Lookahead/Lookbehind ---"
puts "Positive lookahead: #{"hello world".match?(/hello(?=\s)/)}"
puts "Negative lookahead: #{"hello world".match?(/hello(?!\s)/)}"
puts "Positive lookbehind: #{"hello world".match?(/(?<=hello)\sworld/)}"
puts "Negative lookbehind: #{"hello world".match?(/(?<!hello)\sworld/)}"

# Practical use
puts "\n--- Practical Use ---"
text = "Name: John, Age: 30, City: New York"
name = text[/Name: (\w+)/, 1]
age = text[/Age: (\d+)/, 1]
city = text[/City: (.+)/, 1]
puts "Extracted: #{name}, #{age}, #{city}"

log = "2024-01-15 10:30:45 ERROR Something failed"
match = log.match(/(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) (\w+) (.*)/)
puts "Log parsed:"
puts "  Date: #{match[1]}"
puts "  Time: #{match[2]}"
puts "  Level: #{match[3]}"
puts "  Message: #{match[4]}"

# Sanitize
puts "\n--- Sanitize ---"
text = "Hello <script>alert('xss')</script> World"
clean = text.gsub(/<[^>]+>/, "")
puts "Original: #{text}"
puts "Clean: #{clean}"

puts "\nSESSION17-OK"
