# پروژهٔ جلسه ۷۳ — Production Log Monitoring System Solution
require 'json'
require 'csv'
require 'time'
require 'set'

puts "=== Production Log Monitoring System ==="

class LogEntry
  attr_reader :timestamp, :level, :source, :message, :raw, :metadata

  LEVELS = %w[TRACE DEBUG INFO WARN ERROR FATAL].freeze
  LEVEL_ORDER = { "TRACE" => 0, "DEBUG" => 1, "INFO" => 2, "WARN" => 3, "ERROR" => 4, "FATAL" => 5 }.freeze

  def initialize(timestamp, level, source, message, raw, metadata = {})
    @timestamp = timestamp
    @level = level
    @source = source
    @message = message
    @raw = raw
    @metadata = metadata
  end

  def debug?
    @level == "DEBUG"
  end

  def info?
    @level == "INFO"
  end

  def warn?
    @level == "WARN"
  end

  def error?
    @level == "ERROR"
  end

  def fatal?
    @level == "FATAL"
  end

  def trace?
    @level == "TRACE"
  end

  def severity
    LEVEL_ORDER[@level] || 0
  end

  def to_h
    {
      timestamp: @timestamp.iso8601,
      level: @level,
      source: @source,
      message: @message,
      metadata: @metadata
    }
  end
end

class LogParser
  PATTERNS = {
    standard: /^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}) (\w+) \[(\w+)\] (.+)$/,
    custom: /^\[(.+?)\] \[(\w+)\] \[(\w+)\] (.+)$/,
    syslog: /^<(\d+)>(\w{3}\s+\d{1,2}\s+\d{2}:\d{2}:\d{2})\s+\S+\s+(\w+):\s*(.+)$/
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
    when :syslog
      parse_syslog(line)
    else
      parse_standard(line)
    end
  end

  def self.detect_format(line)
    return :json if line.strip.start_with?("{")
    return :custom if line =~ /^\[.+?\] \[\w+\] \[\w+\]/
    return :syslog if line =~ /^<\d+>/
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
    metadata = data["metadata"] || {}

    LogEntry.new(timestamp, level, source, message, line, metadata)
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

  def self.parse_syslog(line)
    match = line.match(PATTERNS[:syslog])
    return nil unless match

    priority = match[1].to_i
    timestamp = Time.parse(match[2])
    source = match[3]
    message = match[4]

    # Map syslog priority to level
    level = case priority
    when 0..2 then "FATAL"
    when 3 then "ERROR"
    when 4 then "WARN"
    when 5 then "INFO"
    when 6..7 then "DEBUG"
    else "INFO"
    end

    LogEntry.new(timestamp, level, source, message, line)
  end
end

class AlertRule
  attr_reader :name, :condition, :severity, :message

  def initialize(name, condition, severity = :warning, message = nil)
    @name = name
    @condition = condition
    @severity = severity
    @message = message || name
  end

  def triggered?(entry)
    @condition.call(entry)
  end
end

class Alert
  attr_reader :rule, :entry, :timestamp

  def initialize(rule, entry)
    @rule = rule
    @entry = entry
    @timestamp = Time.now
  end

  def to_h
    {
      rule: @rule.name,
      severity: @rule.severity,
      message: @rule.message,
      entry: @entry.to_h,
      timestamp: @timestamp.iso8601
    }
  end
end

class LogMonitor
  attr_reader :entries, :alerts, :rules

  def initialize
    @entries = []
    @alerts = []
    @rules = []
    @seen_messages = Set.new
  end

  def add_rule(rule)
    @rules << rule
  end

  def process_line(line)
    entry = LogParser.parse(line)
    return nil unless entry

    @entries << entry
    check_alerts(entry)
    entry
  end

  def process_lines(lines)
    lines.map { |line| process_line(line) }.compact
  end

  def process_file(filename)
    File.readlines(filename).each { |line| process_line(line.chomp) }
  end

  def check_alerts(entry)
    @rules.each do |rule|
      next unless rule.triggered?(entry)

      # Deduplicate similar alerts
      alert_key = "#{rule.name}:#{entry.message}"
      next if @seen_messages.include?(alert_key)

      @seen_messages << alert_key
      @alerts << Alert.new(rule, entry)
    end
  end

  def stats
    {
      total: @entries.size,
      by_level: @entries.group_by(&:level).transform_values(&:size),
      by_source: @entries.group_by(&:source).transform_values(&:size),
      alerts: @alerts.size
    }
  end

  def errors
    @entries.select(&:error?) + @entries.select(&:fatal?)
  end

  def warnings
    @entries.select(&:warn?)
  end

  def recent_errors(limit = 10)
    errors.last(limit)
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
    errors.group_by(&:message).transform_values(&:size)
  end

  def export_json
    {
      stats: stats,
      alerts: @alerts.map(&:to_h),
      entries: @entries.map(&:to_h)
    }.to_json
  end

  def export_csv
    CSV.generate do |csv|
      csv << ["timestamp", "level", "source", "message"]
      @entries.each do |entry|
        csv << [entry.timestamp.iso8601, entry.level, entry.source, entry.message]
      end
    end
  end

  def export_alerts
    @alerts.map(&:to_h)
  end
end

# Setup monitor with alert rules
monitor = LogMonitor.new

# Add alert rules
monitor.add_rule(AlertRule.new(
  "high_error_rate",
  ->(entry) { entry.error? || entry.fatal? },
  :critical,
  "Error or fatal log detected"
))

monitor.add_rule(AlertRule.new(
  "slow_query",
  ->(entry) { entry.message =~ /slow query/i },
  :warning,
  "Slow query detected"
))

monitor.add_rule(AlertRule.new(
  "auth_failure",
  ->(entry) { entry.source == "auth" && entry.message =~ /failed|invalid/i },
  :warning,
  "Authentication failure detected"
))

monitor.add_rule(AlertRule.new(
  "database_error",
  ->(entry) { entry.source == "db" && entry.error? },
  :critical,
  "Database error detected"
))

# Sample production logs
logs = [
  "2024-01-15 10:30:45 INFO [auth] User logged in successfully",
  "2024-01-15 10:30:50 DEBUG [auth] Token validated",
  "2024-01-15 10:31:12 ERROR [db] Connection failed: timeout",
  "2024-01-15 10:31:15 WARN [cache] Cache miss for key user:123",
  "2024-01-15 10:31:20 INFO [api] GET /users 200",
  "2024-01-15 10:32:00 ERROR [auth] Invalid token",
  "2024-01-15 10:32:30 INFO [worker] Job completed",
  "2024-01-15 10:33:00 WARN [db] Slow query detected: SELECT * FROM users",
  "2024-01-15 10:33:15 ERROR [api] POST /users 500",
  "2024-01-15 10:33:20 ERROR [db] Connection pool exhausted",
  "2024-01-15 10:34:00 INFO [auth] User logged out",
  "2024-01-15 10:34:15 WARN [auth] Multiple failed login attempts"
]

monitor.process_lines(logs)

puts "=== Production Log Monitoring System ==="
puts "\nStats:"
stats = monitor.stats
puts "  Total: #{stats[:total]}"
puts "  By level: #{stats[:by_level]}"
puts "  By source: #{stats[:by_source]}"
puts "  Alerts: #{stats[:alerts]}"

puts "\nAlerts:"
monitor.alerts.each do |alert|
  puts "  [#{alert.rule.severity}] #{alert.rule.name}: #{alert.rule.message}"
  puts "    Entry: #{alert.entry.timestamp.strftime("%H:%M:%S")} [#{alert.entry.source}] #{alert.entry.message}"
end

puts "\nRecent errors:"
monitor.recent_errors(5).each do |entry|
  puts "  #{entry.timestamp.strftime("%H:%M:%S")} [#{entry.source}] #{entry.message}"
end

puts "\nError patterns:"
monitor.error_patterns.each do |message, count|
  puts "  #{message}: #{count}"
end

puts "\nTime series (hour):"
monitor.time_series(:hour).each do |time, count|
  puts "  #{time}: #{count}"
end

puts "\nExport JSON (first 300 chars):"
puts monitor.export_json[0..300]

puts "\nExport CSV (first 3 lines):"
monitor.export_csv.lines.first(3).each { |line| puts "  #{line}" }

# Test format detection
puts "\n--- Format Detection ---"
mixed_logs = [
  "2024-01-15 10:30:45 INFO [auth] Standard format",
  '{"timestamp":"2024-01-15T10:30:46Z","level":"INFO","source":"api","message":"JSON format"}',
  "[2024-01-15 10:30:47] [INFO] [db] Custom format",
  "<134>Jan 15 10:30:48 myhost app: Syslog format"
]

mixed_logs.each do |log|
  format = LogParser.detect_format(log)
  entry = LogParser.parse(log)
  puts "  #{format}: #{entry ? entry.message : "parse failed"}"
end

puts "\nPROJECT-COMPLETE"
