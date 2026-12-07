# جلسه ۵۷ — String scanning و sub/gsub Demo
puts "=== String scanning و sub/gsub ==="

# sub و gsub
puts "\n--- sub و gsub ---"
text = "Hello World"
result = text.sub("World", "Ruby")
puts "sub: #{result}"

text = "hello hello hello"
result = text.gsub("hello", "hi")
puts "gsub: #{result}"

text = "2024-01-15"
result = text.sub(/(\d+)-(\d+)-(\d+)/) { "#{$3}/#{$2}/#{$1}" }
puts "date swap: #{result}"

greeting = "Hello John, Hello Mary"
result = greeting.gsub(/Hello (\w+)/) { "Hi #{$1}!" }
puts "greeting: #{result}"

colors = { "red" => "قرمز", "blue" => "آبی", "green" => "سبز" }
text = "red blue green yellow"
result = text.gsub(/\w+/) { |match| colors[match] || match }
puts "colors: #{result}"

# scan با Captures
puts "\n--- scan با Captures ---"
text = "Name: John, Age: 30, City: Tehran"
matches = text.scan(/Name: (\w+), Age: (\d+), City: (\w+)/)
puts "full match: #{matches.inspect}"

names = text.scan(/(\w+):/) { |m| m[0] }
puts "keys: #{names.inspect}"

words = text.scan(/\w+/)
puts "words: #{words.inspect}"

text = "Contact: john@example.com or mary@test.org"
emails = text.scan(/[\w.]+@[\w.]+/)
puts "emails: #{emails.inspect}"

log = "2024-01-15 10:30:45 ERROR something failed"
matches = log.scan(/(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) (\w+) (.+)/)
puts "log: #{matches.inspect}"

# split و partition
puts "\n--- split و partition ---"
text = "one,two,three,four"
parts = text.split(",")
puts "split: #{parts.inspect}"

text = "a,b,c,d,e"
parts = text.split(",", 3)
puts "split limit: #{parts.inspect}"

text = "one two\tthree\nfour"
parts = text.split(/\s+/)
puts "split regex: #{parts.inspect}"

text = "Hello World Ruby"
before, match, after = text.partition("World")
puts "partition: before='#{before}' match='#{match}' after='#{after}'"

text = "one two three two four"
before, match, after = text.rpartition("two")
puts "rpartition: before='#{before}' match='#{match}' after='#{after}'"

# Chomp و Strip
puts "\n--- Chomp و Strip ---"
text = "Hello\n"
puts "chomp: '#{text.chomp}'"
text = "Hello\r\n"
puts "chomp crlf: '#{text.chomp}'"

text = "  Hello World  "
puts "strip: '#{text.strip}'"
puts "lstrip: '#{text.lstrip}'"
puts "rstrip: '#{text.rstrip}'"

# Mutation vs non-mutation
puts "\n--- Mutation vs Non-Mutation ---"
text = "Hello"
result = text.upcase
puts "non-mutating: result='#{result}' text='#{text}'"

text.upcase!
puts "mutating: text='#{text}'"

text = "hello"
text << " world"
text.sub!("world", "Ruby")
text.gsub!(/o/, "0")
puts "mutations: #{text}"

name = "John"
upcased = name.upcase!
puts "careful: name='#{name}' upcased='#{upcased}'"

# Practical patterns
puts "\n--- Practical Patterns ---"

# CSV-like parsing
line = "John,Doe,30,Tehran"
fields = line.split(",")
name = "#{fields[0]} #{fields[1]}"
age = fields[2].to_i
city = fields[3]
puts "CSV: #{name}, #{age}, #{city}"

# Log parsing
log_line = "2024-01-15 10:30:45 ERROR [auth] Login failed for user john"
timestamp = log_line[/\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/]
level = log_line[/\b(ERROR|WARN|INFO|DEBUG)\b/]
message = log_line.sub(/^\S+ \S+ \w+ \[\w+\] /, "")
puts "Log: timestamp='#{timestamp}' level='#{level}' message='#{message}'"

# Text cleanup
def clean_text(text)
  text.strip
      .gsub(/\s+/, " ")
      .gsub(/[.!?]+/, ".")
      .sub(/^./) { |c| c.upcase }
end

puts "clean: '#{clean_text("  hello   world!!!  ")}'"

puts "\nSESSION57-OK"
