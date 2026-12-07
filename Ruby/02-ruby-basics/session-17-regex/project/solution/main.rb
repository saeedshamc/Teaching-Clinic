# پروژهٔ جلسه ۱۷ — Regex Toolkit Solution
puts "=== Regex Toolkit ==="

# Regex toolkit class
class RegexToolkit
  PATTERNS = {
    email: /\A[\w+\-.]+@[a-z\d\-]+(?:\.[a-z\d\-]+)*\.[a-z]+\z/i,
    phone: /\A\d{3}-\d{3}-\d{4}\z/,
    date: /\A\d{4}-\d{2}-\d{2}\z/,
    url: %r{\Ahttps?://[\w\-]+(\.[\w\-]+)+(/.*)?\z},
    ip: /\A\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\z/
  }.freeze

  def self.validate(type, value)
    pattern = PATTERNS[type]
    return false unless pattern
    value.match?(pattern)
  end

  def self.extract(pattern, text)
    match = text.match(pattern)
    match ? match.captures : []
  end

  def self.replace(pattern, text, replacement)
    text.gsub(pattern, replacement)
  end

  def self.scan(pattern, text)
    text.scan(pattern)
  end
end

# Validation tests
puts "Validation:"
puts "  Email valid: #{RegexToolkit.validate(:email, "user@example.com")}"
puts "  Email invalid: #{RegexToolkit.validate(:email, "invalid")}"
puts "  Phone valid: #{RegexToolkit.validate(:phone, "123-456-7890")}"
puts "  Phone invalid: #{RegexToolkit.validate(:phone, "1234567890")}"
puts "  Date valid: #{RegexToolkit.validate(:date, "2024-01-15")}"
puts "  Date invalid: #{RegexToolkit.validate(:date, "15/01/2024")}"
puts "  URL valid: #{RegexToolkit.validate(:url, "https://example.com/path")}"
puts "  URL invalid: #{RegexToolkit.validate(:url, "not a url")}"
puts "  IP valid: #{RegexToolkit.validate(:ip, "192.168.1.1")}"
puts "  IP invalid: #{RegexToolkit.validate(:ip, "999.999.999.999")}"

# Extraction
puts "\nExtraction:"
text = "Name: John Doe, Age: 30, City: New York"
name = RegexToolkit.extract(/Name: (\w+ \w+)/, text)
age = RegexToolkit.extract(/Age: (\d+)/, text)
city = RegexToolkit.extract(/City: (.+)/, text)
puts "  Name: #{name.inspect}"
puts "  Age: #{age.inspect}"
puts "  City: #{city.inspect}"

# Log parsing
puts "\nLog parsing:"
log = "2024-01-15 10:30:45 ERROR Something failed"
match = log.match(/(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) (\w+) (.*)/)
puts "  Date: #{match[1]}"
puts "  Time: #{match[2]}"
puts "  Level: #{match[3]}"
puts "  Message: #{match[4]}"

# Sanitization
puts "\nSanitization:"
text = "Hello <script>alert('xss')</script> World"
clean = RegexToolkit.replace(/<[^>]+>/, text, "")
puts "  Original: #{text}"
puts "  Clean: #{clean}"

# Scan
puts "\nScan:"
text = "Contact: user@example.com or admin@test.org"
emails = RegexToolkit.scan(/[\w+\-.]+@[a-z\d\-]+(?:\.[a-z\d\-]+)*\.[a-z]+/i, text)
puts "  Emails found: #{emails.inspect}"

puts "\nPROJECT-COMPLETE"
