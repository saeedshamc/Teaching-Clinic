# جلسه ۶۲ — String#scan/regex deep dive Demo
puts "=== String#scan/regex deep dive ==="

# String#scan
puts "\n--- String#scan ---"
text = "foo123bar456baz"
puts "scan digits: #{text.scan(/\d+/).inspect}"

text = "name:John age:30 city:Tehran"
puts "scan keys: #{text.scan(/(\w+):/) { |m| m[0] }.inspect}"

text = "John:30:Tehran Mary:25:Isfahan"
puts "scan pairs: #{text.scan(/(\w+):(\d+):(\w+)/).inspect}"

text = "a1b2c3"
text.scan(/(\w)(\d)/) do |letter, digit|
  puts "  #{letter} = #{digit}"
end

# Named captures
puts "\n--- Named Captures ---"
text = "2024-01-15 10:30:45 ERROR [auth] Login failed"
match = text.match(/(?<date>\d{4}-\d{2}-\d{2}) (?<time>\d{2}:\d{2}:\d{2}) (?<level>\w+) \[(?<source>\w+)\] (?<message>.+)/)
puts "date: #{match[:date]}"
puts "time: #{match[:time]}"
puts "level: #{match[:level]}"
puts "source: #{match[:source]}"
puts "message: #{match[:message]}"

logs = [
  "2024-01-15 10:30:45 ERROR [auth] Login failed",
  "2024-01-15 10:31:00 INFO [api] User logged in"
]
logs.each do |log|
  m = log.match(/(?<date>\d{4}-\d{2}-\d{2}) (?<time>\d{2}:\d{2}:\d{2}) (?<level>\w+) \[(?<source>\w+)\] (?<message>.+)/)
  puts "#{m[:level]} from #{m[:source]}: #{m[:message]}"
end

# Backreferences
puts "\n--- Backreferences ---"
text = "hello hello"
puts "backref: #{text.match(/(\w+) \1/).inspect}"

text = "John said 'hello' and Mary said 'hello'"
puts "captures: #{text.scan(/(\w+) said '(\w+)'/).inspect}"

text = "foo bar foo bar"
result = text.gsub(/(\w+) (\w+) \1 \2/) { "#{$2} #{$1} #{$1} #{$2}" }
puts "substitute: #{result}"

# Regex modifiers
puts "\n--- Regex Modifiers ---"
t = "Hello WORLD"
puts "case-insensitive: #{t.match(/hello/i).inspect}"
puts "gsub i: #{t.gsub(/world/i, "Ruby")}"

text = "line1\nline2\nline3"
puts "multiline: #{text.scan(/^line\d$/m).inspect}"

text = "line1\nline2"
puts "dotall: #{text.match(/line1.line2/m).inspect}"

text = "Hello\nWorld"
puts "combined: #{text.match(/hello.world/im).inspect}"

# String#match و String#[]
puts "\n--- String#match و String#[] ---"
text = "2024-01-15 10:30:45 ERROR [auth] Login failed"
match = text.match(/(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) (\w+)/)
puts "match[0]: #{match[0]}"
puts "match[1]: #{match[1]}"
puts "match[2]: #{match[2]}"
puts "match[3]: #{match[3]}"

puts "[] date: #{text[/\d{4}-\d{2}-\d{2}/]}"
puts "[] time: #{text[/\d{2}:\d{2}:\d{2}/]}"
puts "[] first word: #{text[/\w+/]}"
puts "[] no match: #{text[/xyz/].inspect}"

# Practical patterns
puts "\n--- Practical Patterns ---"

# Email extraction
text = "Contact: john@example.com or mary@test.org for info"
emails = text.scan(/[\w.]+@[\w.]+\.\w+/)
puts "emails: #{emails.inspect}"

text = "From: john@example.com To: mary@test.org"
match = text.match(/From: (?<from>[\w.]+@[\w.]+\.\w+) To: (?<to>[\w.]+@[\w.]+\.\w+)/)
puts "from: #{match[:from]}"
puts "to: #{match[:to]}"

# URL parsing
text = "Visit https://example.com/path?query=1 or http://test.org/page"
urls = text.scan(/https?:\/\/[^\s]+/)
puts "urls: #{urls.inspect}"

url = "https://example.com/path?query=1"
match = url.match(%r{(?<protocol>https?)://(?<host>[^/]+)(?<path>/[^?]*)?(?<query>\?.*)?})
puts "protocol: #{match[:protocol]}"
puts "host: #{match[:host]}"
puts "path: #{match[:path]}"
puts "query: #{match[:query]}"

# Log parsing
logs = [
  "2024-01-15 10:30:45 ERROR [auth] Login failed for user john",
  "2024-01-15 10:31:00 INFO [api] GET /users 200",
  "2024-01-15 10:31:15 WARN [cache] Cache miss for key user:123"
]

pattern = /(?<date>\d{4}-\d{2}-\d{2}) (?<time>\d{2}:\d{2}:\d{2}) (?<level>\w+) \[(?<source>\w+)\] (?<message>.+)/

logs.each do |log|
  m = log.match(pattern)
  puts "#{m[:date]} #{m[:time]} [#{m[:level]}] #{m[:source]}: #{m[:message]}"
end

# CSV-like parsing
text = "name,age,city\nJohn,30,Tehran\nMary,25,Isfahan"
text.each_line do |line|
  fields = line.strip.split(",")
  puts "#{fields[0]} is #{fields[1]} from #{fields[2]}"
end

# Performance tips
puts "\n--- Performance Tips ---"
text = "hello world"
puts "anchored: #{text.match(/\Ahello/).inspect}"

text = "abc123def"
puts "alternation: #{text.scan(/[a-z]+|[0-9]+/).inspect}"
puts "char class: #{text.scan(/[a-z0-9]+/).inspect}"

text = "hello world"
puts "non-capturing: #{text.match(/(?:hello|world)/).inspect}"
puts "capturing: #{text.match(/(hello|world)/).inspect}"

EMAIL_REGEX = /[\w.]+@[\w.]+\.\w+/.freeze
texts = ["john@example.com", "mary@test.org"]
texts.each { |t| puts "precompiled: #{t.match(EMAIL_REGEX).inspect}" }

puts "\nSESSION62-OK"
