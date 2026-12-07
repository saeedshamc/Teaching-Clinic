# پروژهٔ جلسه ۶۲ — Text Analytics Engine Solution
require 'json'

puts "=== Text Analytics Engine ==="

class TextAnalyzer
  attr_reader :patterns, :results

  def initialize
    @patterns = {}
    @results = []
  end

  def add_pattern(name, regex)
    @patterns[name] = regex
  end

  def analyze(text)
    result = { text: text, matches: {} }

    @patterns.each do |name, regex|
      matches = text.scan(regex)
      result[:matches][name] = matches unless matches.empty?
    end

    @results << result
    result
  end

  def analyze_all(texts)
    texts.map { |text| analyze(text) }
  end

  def stats
    {
      total_analyzed: @results.size,
      patterns_used: @patterns.keys,
      matches_by_pattern: @results.map { |r| r[:matches].keys }.flatten.tally
    }
  end

  def export_json
    JSON.pretty_generate(@results)
  end
end

class LogParser
  LOG_PATTERN = /(?<timestamp>\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}) (?<level>\w+) \[(?<source>\w+)\] (?<message>.+)/

  def self.parse(line)
    match = line.match(LOG_PATTERN)
    return nil unless match

    {
      timestamp: match[:timestamp],
      level: match[:level],
      source: match[:source],
      message: match[:message]
    }
  end

  def self.parse_all(lines)
    lines.map { |line| parse(line) }.compact
  end
end

class EmailParser
  EMAIL_PATTERN = /(?<name>[^<]+) <(?<from>[\w.]+@[\w.]+\.\w+)>/
  SUBJECT_PATTERN = /Subject: (?<subject>.+)/
  BODY_PATTERN = /\n\n(?<body>.+)/m

  def self.parse(text)
    email = {}

    if match = text.match(EMAIL_PATTERN)
      email[:from] = match[:from]
      email[:from_name] = match[:name].sub(/^(From|To):\s*/, "").strip
    end

    if match = text.match(SUBJECT_PATTERN)
      email[:subject] = match[:subject]
    end

    if match = text.match(BODY_PATTERN)
      email[:body] = match[:body].strip
    end

    email
  end
end

class URLParser
  URL_PATTERN = %r{(?<protocol>https?)://(?<host>[^\s/?]+)(?<path>/[^\s?]*)?(?<query>\?[^\s]*)?}

  def self.parse(url)
    match = url.match(URL_PATTERN)
    return nil unless match

    {
      protocol: match[:protocol],
      host: match[:host],
      path: match[:path],
      query: match[:query]
    }
  end

  def self.extract_all(text)
    text.scan(URL_PATTERN).map do |protocol, host, path, query|
      {
        protocol: protocol,
        host: host,
        path: path,
        query: query
      }
    end
  end
end

# Test analyzer
analyzer = TextAnalyzer.new
analyzer.add_pattern("emails", /[\w.]+@[\w.]+\.\w+/)
analyzer.add_pattern("urls", /https?:\/\/[^\s]+/)
analyzer.add_pattern("dates", /\d{4}-\d{2}-\d{2}/)
analyzer.add_pattern("times", /\d{2}:\d{2}:\d{2}/)

texts = [
  "Contact john@example.com or visit https://example.com on 2024-01-15 at 10:30:45",
  "Email mary@test.org for details at http://test.org/page on 2024-01-16",
  "Meeting at 2024-01-17 14:00:00 with team@example.com"
]

puts "Analyzing texts:"
analyzer.analyze_all(texts).each_with_index do |result, i|
  puts "\nText #{i + 1}:"
  puts "  #{result[:text]}"
  result[:matches].each do |pattern, matches|
    puts "  #{pattern}: #{matches.inspect}"
  end
end

puts "\nStats: #{analyzer.stats.inspect}"

# Test log parser
puts "\nLog parsing:"
logs = [
  "2024-01-15 10:30:45 ERROR [auth] Login failed for user john",
  "2024-01-15 10:31:00 INFO [api] GET /users 200",
  "2024-01-15 10:31:15 WARN [cache] Cache miss for key user:123"
]

LogParser.parse_all(logs).each do |log|
  puts "  #{log[:level]} [#{log[:source]}]: #{log[:message]}"
end

# Test email parser
puts "\nEmail parsing:"
email_text = <<~EMAIL
  From: John Doe <john@example.com>
  To: Mary Smith <mary@test.org>
  Subject: Meeting Tomorrow

  Hi Mary,

  Let's meet tomorrow at 10 AM.

  Best,
  John
EMAIL

email = EmailParser.parse(email_text)
puts "  From: #{email[:from]} (#{email[:from_name]})"
puts "  Subject: #{email[:subject]}"
puts "  Body: #{email[:body][0..50]}..."

# Test URL parser
puts "\nURL parsing:"
url = "https://example.com/path?query=1&other=2"
parsed = URLParser.parse(url)
puts "  Protocol: #{parsed[:protocol]}"
puts "  Host: #{parsed[:host]}"
puts "  Path: #{parsed[:path]}"
puts "  Query: #{parsed[:query]}"

text_with_urls = "Visit https://example.com or http://test.org/page for more"
urls = URLParser.extract_all(text_with_urls)
puts "\nURLs found: #{urls.size}"
urls.each { |u| puts "  #{u[:protocol]}://#{u[:host]}#{u[:path]}" }

puts "\nPROJECT-COMPLETE"
