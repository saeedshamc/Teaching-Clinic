# جلسه ۷۳ — Capstone: Log Analyzer

## اهداف یادگیری
- Parse various log formats
- Log aggregation و statistics
- Pattern matching برای log extraction
- Time-based analysis
- Error detection و alerting
- Export به reports
- Real-time log processing

## پروژهٔ Capstone

یک log analyzer کامل بسازید که:
- Various log formats را parse کند
- Log levels و categories را تشخیص دهد
- Statistics و metrics محاسبه کند
- Error patterns را شناسایی کند
- Time-based analysis انجام دهد
- Export به reports (JSON، CSV، text)
- Real-time processing پشتیبانی کند

## Log Formats

```log
# Standard format
2024-01-15 10:30:45 INFO [auth] User logged in successfully
2024-01-15 10:31:12 ERROR [db] Connection failed: timeout
2024-01-15 10:31:15 WARN [cache] Cache miss for key user:123

# JSON format
{"timestamp":"2024-01-15T10:30:45Z","level":"INFO","source":"auth","message":"User logged in"}
{"timestamp":"2024-01-15T10:31:12Z","level":"ERROR","source":"db","message":"Connection failed"}

# Custom format
[2024-01-15 10:30:45] [INFO] [auth] User logged in
```

## Implementation

```ruby
require 'json'
require 'csv'
require 'time'

class LogEntry
  attr_reader :timestamp, :level, :source, :message, :raw

  LEVELS = %w[DEBUG INFO WARN ERROR FATAL].freeze

  def initialize(timestamp, level, source, message, raw)
    @timestamp = timestamp
    @level = level
    @source = source
    @message = message
    @raw = raw
  end

  def debug? then @level == "DEBUG" end
  def info? then @level == "INFO" end
  def warn? then @level == "WARN" end
  def error? then @level == "ERROR" end
  def fatal? then @level == "FATAL" end

  def to_h
    {
      timestamp: @timestamp.iso8601,
      level: @level,
      source: @source,
      message: @message
    }
  end
end

class LogParser
  PATTERNS = {
    standard: /^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}) (\w+) \[(\w+)\] (.+)$/,
    json: nil,  # handled separately
    custom: /^\[(.+?)\] \[(\w+)\] \[(\w+)\] (.+)$/
  }.freeze

  def self.parse(line, format = :auto)
    format = detect_format(line) if format == :auto

    case format
    when :standard
      parse_standard(line)
    when :json
      parse_json(line)
    when :custom
      parse_custom(line)
    else
      parse_standard(line)
    end
  end

  def self.detect_format(line)
    return :json if line.strip.start_with?("{")
    return :custom if line =~ /^\[.+?\] \[\w+\] \[\w+\]/
    :standard
  end

  def self.parse_standard(line)
    match = line.match(PATTERNS[:standard])
    return nil unless match

    timestamp = Time.parse(match[1])
    level = match[2].upcase
    source = match[3]
    message = match[4]

    LogEntry.new(timestamp, level, source, message, line)
  end

  def self.parse_json(line)
    data = JSON.parse(line)
    timestamp = Time.parse(data["timestamp"])
    level = data["level"].upcase
    source = data["source"]
    message = data["message"]

    LogEntry.new(timestamp, level, source, message, line)
  rescue JSON::ParserError
    nil
  end

  def self.parse_custom(line)
    match = line.match(PATTERNS[:custom])
    return nil unless match

    timestamp = Time.parse(match[1])
    level = match[2].upcase
    source = match[3]
    message = match[4]

    LogEntry.new(timestamp, level, source, message, line)
  end
end

class LogAnalyzer
  attr_reader :entries

  def initialize
    @entries = []
  end

  def add_line(line)
    entry = LogParser.parse(line)
    @entries << entry if entry
  end

  def add_lines(lines)
    lines.each { |line| add_line(line) }
  end

  def add_file(filename)
    File.readlines(filename).each { |line| add_line(line.chomp) }
  end

  def errors
    @entries.select(&:error?) + @entries.select(&:fatal?)
  end

  def warnings
    @entries.select(&:warn?)
  end

  def infos
    @entries.select(&:info?)
  end

  def debugs
    @entries.select(&:debug?)
  end

  def by_level(level)
    @entries.select { |e| e.level == level.upcase }
  end

  def by_source(source)
    @entries.select { |e| e.source == source }
  end

  def by_time_range(start_time, end_time)
    @entries.select { |e| e.timestamp >= start_time && e.timestamp <= end_time }
  end

  def stats
    {
      total: @entries.size,
      debug: debugs.size,
      info: infos.size,
      warn: warnings.size,
      error: errors.size,
      by_source: @entries.group_by(&:source).transform_values(&:size),
      by_level: @entries.group_by(&:level).transform_values(&:size)
    }
  end

  def time_series(interval = :hour)
    @entries.group_by do |entry|
      case interval
      when :hour
        entry.timestamp.strftime("%Y-%m-%d %H:00")
      when :day
        entry.timestamp.strftime("%Y-%m-%d")
      else
        entry.timestamp.to_i
      end
    end.transform_values(&:size)
  end

  def error_patterns
    @entries.select(&:error?).group_by(&:message).transform_values(&:size)
  end

  def export_json
    @entries.map(&:to_h).to_json
  end

  def export_csv
    CSV.generate do |csv|
      csv << ["timestamp", "level", "source", "message"]
      @entries.each do |entry|
        csv << [entry.timestamp.iso8601, entry.level, entry.source, entry.message]
      end
    end
  end

  def export_text
    @entries.map do |entry|
      "[#{entry.timestamp.strftime("%Y-%m-%d %H:%M:%S")}] [#{entry.level}] [#{entry.source}] #{entry.message}"
    end.join("\n")
  end
end

# Sample logs
logs = [
  "2024-01-15 10:30:45 INFO [auth] User logged in successfully",
  "2024-01-15 10:30:50 DEBUG [auth] Token validated",
  "2024-01-15 10:31:12 ERROR [db] Connection failed: timeout",
  "2024-01-15 10:31:15 WARN [cache] Cache miss for key user:123",
  "2024-01-15 10:31:20 INFO [api] GET /users 200",
  "2024-01-15 10:32:00 ERROR [auth] Invalid token",
  "2024-01-15 10:32:30 INFO [worker] Job completed",
  "2024-01-15 10:33:00 WARN [db] Slow query detected",
  "2024-01-15 10:33:15 ERROR [api] POST /users 500",
  "2024-01-15 10:34:00 INFO [auth] User logged out"
]

analyzer = LogAnalyzer.new
analyzer.add_lines(logs)

puts "=== Log Analyzer ==="
puts "\nStats:"
stats = analyzer.stats
puts "  Total: #{stats[:total]}"
puts "  Debug: #{stats[:debug]}"
puts "  Info: #{stats[:info]}"
puts "  Warn: #{stats[:warn]}"
puts "  Error: #{stats[:error]}"
puts "  By source: #{stats[:by_source]}"
puts "  By level: #{stats[:by_level]}"

puts "\nErrors:"
analyzer.errors.each do |entry|
  puts "  #{entry.timestamp.strftime("%H:%M:%S")} [#{entry.source}] #{entry.message}"
end

puts "\nWarnings:"
analyzer.warnings.each do |entry|
  puts "  #{entry.timestamp.strftime("%H:%M:%S")} [#{entry.source}] #{entry.message}"
end

puts "\nBy source 'auth':"
analyzer.by_source("auth").each do |entry|
  puts "  #{entry.level}: #{entry.message}"
end

puts "\nError patterns:"
analyzer.error_patterns.each do |message, count|
  puts "  #{message}: #{count}"
end

puts "\nTime series (hour):"
analyzer.time_series(:hour).each do |time, count|
  puts "  #{time}: #{count}"
end

puts "\nExport JSON (first 200 chars):"
puts analyzer.export_json[0..200]

puts "\nExport CSV (first 3 lines):"
analyzer.export_csv.lines.first(3).each { |line| puts "  #{line}" }

puts "\nSESSION73-OK"
