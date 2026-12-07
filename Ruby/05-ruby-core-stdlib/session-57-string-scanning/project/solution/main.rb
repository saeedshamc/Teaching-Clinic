# پروژهٔ جلسه ۵۷ — Log Analyzer Solution
require 'json'

puts "=== Log Analyzer ==="

class LogEntry
  attr_reader :timestamp, :level, :message, :source

  def initialize(timestamp, level, message, source = nil)
    @timestamp = timestamp
    @level = level
    @message = message
    @source = source
  end

  def error?
    @level == "ERROR"
  end

  def warning?
    @level == "WARN"
  end

  def info?
    @level == "INFO"
  end
end

class LogAnalyzer
  attr_reader :entries

  def initialize
    @entries = []
  end

  def parse_line(line)
    # Pattern: "2024-01-15 10:30:45 ERROR [auth] Login failed"
    match = line.match(/(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) (\w+)(?: \[(\w+)\])? (.+)/)
    return nil unless match

    timestamp = "#{match[1]} #{match[2]}"
    level = match[3]
    source = match[4]
    message = match[5]

    LogEntry.new(timestamp, level, message, source)
  end

  def add_line(line)
    entry = parse_line(line)
    @entries << entry if entry
  end

  def add_lines(lines)
    lines.each { |line| add_line(line) }
  end

  def errors
    @entries.select(&:error?)
  end

  def warnings
    @entries.select(&:warning?)
  end

  def infos
    @entries.select(&:info?)
  end

  def by_level(level)
    @entries.select { |e| e.level == level }
  end

  def by_source(source)
    @entries.select { |e| e.source == source }
  end

  def stats
    {
      total: @entries.size,
      errors: errors.size,
      warnings: warnings.size,
      infos: infos.size,
      by_source: @entries.group_by(&:source).transform_values(&:size)
    }
  end

  def export_json
    @entries.map do |e|
      {
        timestamp: e.timestamp,
        level: e.level,
        message: e.message,
        source: e.source
      }
    end.to_json
  end
end

# Sample logs
logs = [
  "2024-01-15 10:30:45 INFO [auth] User logged in",
  "2024-01-15 10:31:12 ERROR [db] Connection failed",
  "2024-01-15 10:31:15 WARN [cache] Cache miss for key user:123",
  "2024-01-15 10:32:00 INFO [api] GET /users 200",
  "2024-01-15 10:32:30 ERROR [auth] Invalid token",
  "2024-01-15 10:33:00 INFO [worker] Job completed"
]

analyzer = LogAnalyzer.new
analyzer.add_lines(logs)

puts "Stats:"
stats = analyzer.stats
puts "  Total: #{stats[:total]}"
puts "  Errors: #{stats[:errors]}"
puts "  Warnings: #{stats[:warnings]}"
puts "  Infos: #{stats[:infos]}"
puts "  By source: #{stats[:by_source]}"

puts "\nErrors:"
analyzer.errors.each do |entry|
  puts "  #{entry.timestamp} [#{entry.source}] #{entry.message}"
end

puts "\nWarnings:"
analyzer.warnings.each do |entry|
  puts "  #{entry.timestamp} [#{entry.source}] #{entry.message}"
end

puts "\nBy source 'auth':"
analyzer.by_source("auth").each do |entry|
  puts "  #{entry.level}: #{entry.message}"
end

puts "\nExport JSON:"
puts analyzer.export_json

puts "\nPROJECT-COMPLETE"
