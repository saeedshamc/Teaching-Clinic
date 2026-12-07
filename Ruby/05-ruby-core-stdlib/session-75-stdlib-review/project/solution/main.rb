# پروژهٔ جلسه ۷۵ — System Monitor CLI Solution
require 'csv'
require 'json'
require 'yaml'
require 'time'
require 'benchmark'

puts "=== System Monitor CLI ==="

# --- Custom Exceptions ---
class MonitorError < StandardError; end
class ParseError < MonitorError; end
class SourceError < MonitorError; end

# --- Log Entry ---
class LogEntry
  attr_reader :timestamp, :level, :service, :message, :raw

  LEVELS = %w[DEBUG INFO WARN ERROR FATAL].freeze

  def initialize(timestamp, level, service, message, raw)
    @timestamp = timestamp
    @level = level
    @service = service
    @message = message
    @raw = raw
  end

  def error?
    %w[ERROR FATAL].include?(@level)
  end

  def warn?
    @level == "WARN"
  end

  def to_h
    { timestamp: @timestamp, level: @level, service: @service, message: @message }
  end
end

# --- Parsers ---
class LogParser
  SYSLOG_PATTERN = /\[(?<time>[^\]]+)\]\s+(?<level>\w+):\s+(?<service>\S+):\s+(?<message>.+)/
  JSON_PATTERN = /\{.*\}/

  def self.parse(line)
    line = line.strip
    return nil if line.empty?

    # Try JSON first
    if line.start_with?("{")
      parse_json(line)
    else
      parse_syslog(line)
    end
  rescue => e
    raise ParseError, "Failed to parse: #{e.message}"
  end

  def self.parse_syslog(line)
    match = SYSLOG_PATTERN.match(line)
    return nil unless match

    begin
      timestamp = Time.parse(match[:time])
    rescue
      timestamp = Time.now
    end

    LogEntry.new(
      timestamp,
      match[:level].upcase,
      match[:service],
      match[:message],
      line
    )
  end

  def self.parse_json(line)
    data = JSON.parse(line)
    LogEntry.new(
      Time.parse(data["timestamp"] || Time.now.to_s),
      (data["level"] || "INFO").upcase,
      data["service"] || "unknown",
      data["message"] || "",
      line
    )
  rescue JSON::ParserError
    nil
  end
end

# --- Sources ---
class LogSource
  attr_reader :name, :path, :type

  def initialize(name, path, type = :auto)
    @name = name
    @path = path
    @type = type
  end

  def read
    raise SourceError, "File not found: #{@path}" unless File.exist?(@path)

    entries = []
    errors = []

    File.foreach(@path) do |line|
      begin
        entry = LogParser.parse(line)
        entries << entry if entry
      rescue ParseError => e
        errors << { line: line.strip, error: e.message }
      end
    end

    { entries: entries, errors: errors }
  end
end

# --- Statistics Collector ---
class StatsCollector
  attr_reader :entries, :errors

  def initialize
    @entries = []
    @errors = []
    @metrics = Hash.new(0)
  end

  def add_entries(entries)
    @entries.concat(entries)
    entries.each do |entry|
      @metrics["level_#{entry.level}"] += 1
      @metrics["service_#{entry.service}"] += 1
      @metrics["hour_#{entry.timestamp.hour}"] += 1
    end
  end

  def add_errors(errors)
    @errors.concat(errors)
  end

  def total
    @entries.size
  end

  def by_level
    @entries.group_by(&:level).transform_values(&:size)
  end

  def by_service
    @entries.group_by(&:service).transform_values(&:size)
  end

  def error_rate
    return 0.0 if @entries.empty?
    @entries.count(&:error?).to_f / @entries.size
  end

  def top_errors(limit = 5)
    @entries.select(&:error?)
            .group_by(&:message)
            .transform_values(&:size)
            .sort_by { |_, v| -v }
            .first(limit)
            .to_h
  end

  def hourly_distribution
    @entries.group_by { |e| e.timestamp.hour }
            .transform_values(&:size)
            .sort.to_h
  end

  def summary
    {
      total: total,
      by_level: by_level,
      by_service: by_service,
      error_rate: (error_rate * 100).round(2),
      top_errors: top_errors,
      hourly: hourly_distribution,
      parse_errors: @errors.size
    }
  end
end

# --- Report Generator ---
class ReportGenerator
  def self.to_json(stats, path = nil)
    json = JSON.pretty_generate(stats)
    path ? File.write(path, json) : json
  end

  def self.to_csv(stats, path)
    CSV.open(path, "w") do |csv|
      csv << ["Metric", "Value"]
      csv << ["Total Entries", stats[:total]]
      csv << ["Error Rate %", stats[:error_rate]]
      csv << ["Parse Errors", stats[:parse_errors]]

      stats[:by_level].each do |level, count|
        csv << ["Level #{level}", count]
      end

      stats[:by_service].each do |service, count|
        csv << ["Service #{service}", count]
      end
    end
  end

  def self.to_html(stats, path)
    html = <<~HTML
      <!DOCTYPE html>
      <html>
      <head><title>System Monitor Report</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        h1 { color: #333; }
        .metric { background: #f5f5f5; padding: 10px; margin: 10px 0; border-radius: 5px; }
        .error { color: #d32f2f; }
        .warn { color: #f57c00; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background: #4CAF50; color: white; }
      </style>
      </head>
      <body>
        <h1>System Monitor Report</h1>
        <p>Generated: #{Time.now.strftime("%Y-%m-%d %H:%M:%S")}</p>

        <div class="metric">
          <h2>Summary</h2>
          <p><strong>Total Entries:</strong> #{stats[:total]}</p>
          <p><strong>Error Rate:</strong> <span class="#{stats[:error_rate] > 10 ? 'error' : 'warn'}">#{stats[:error_rate]}%</span></p>
          <p><strong>Parse Errors:</strong> #{stats[:parse_errors]}</p>
        </div>

        <div class="metric">
          <h2>By Level</h2>
          <table>
            <tr><th>Level</th><th>Count</th></tr>
            #{stats[:by_level].map { |l, c| "<tr><td>#{l}</td><td>#{c}</td></tr>" }.join}
          </table>
        </div>

        <div class="metric">
          <h2>By Service</h2>
          <table>
            <tr><th>Service</th><th>Count</th></tr>
            #{stats[:by_service].map { |s, c| "<tr><td>#{s}</td><td>#{c}</td></tr>" }.join}
          </table>
        </div>

        <div class="metric">
          <h2>Top Errors</h2>
          <table>
            <tr><th>Error</th><th>Count</th></tr>
            #{stats[:top_errors].map { |e, c| "<tr><td>#{e}</td><td>#{c}</td></tr>" }.join}
          </table>
        </div>
      </body>
      </html>
    HTML

    path ? File.write(path, html) : html
  end
end

# --- Main Monitor ---
class SystemMonitor
  attr_reader :sources, :stats, :errors

  def initialize
    @sources = []
    @stats = StatsCollector.new
    @errors = []
  end

  def add_source(source)
    @sources << source
    self
  end

  def collect
    @sources.each do |source|
      puts "Reading #{source.name}..."
      begin
        result = source.read
        @stats.add_entries(result[:entries])
        @stats.add_errors(result[:errors])
        puts "  #{result[:entries].size} entries, #{result[:errors].size} errors"
      rescue SourceError => e
        @errors << { source: source.name, error: e.message }
        puts "  Error: #{e.message}"
      end
    end
    self
  end

  def report
    stats = @stats.summary

    puts "\n=== System Monitor Report ==="
    puts "Total entries: #{stats[:total]}"
    puts "Error rate: #{stats[:error_rate]}%"
    puts "Parse errors: #{stats[:parse_errors]}"
    puts "\nBy level:"
    stats[:by_level].sort.each { |l, c| puts "  #{l}: #{c}" }
    puts "\nBy service:"
    stats[:by_service].sort_by { |_, c| -c }.each { |s, c| puts "  #{s}: #{c}" }
    puts "\nTop errors:"
    stats[:top_errors].each { |e, c| puts "  #{c}x #{e[0..60]}" }
  end

  def export(format, path)
    stats = @stats.summary

    case format
    when :json then ReportGenerator.to_json(stats, path)
    when :csv then ReportGenerator.to_csv(stats, path)
    when :html then ReportGenerator.to_html(stats, path)
    else raise MonitorError, "Unknown format: #{format}"
    end

    puts "Exported #{format.upcase} report to #{path}"
  end

  def benchmark(&block)
    puts "\n--- Benchmark ---"
    Benchmark.bm(15) do |x|
      x.report("collect") { collect }
      x.report("report")  { report }
    end
  end
end

# --- Test Data ---
File.write("app.log", <<~LOG)
  [2024-01-15 10:30:00] INFO: web: Server started on port 3000
  [2024-01-15 10:31:00] INFO: db: Connection established
  [2024-01-15 10:32:00] WARN: web: High memory usage detected
  [2024-01-15 10:33:00] ERROR: api: Failed to connect to database
  [2024-01-15 10:34:00] ERROR: api: Timeout after 30s
  [2024-01-15 10:35:00] INFO: web: Request processed in 45ms
  [2024-01-15 10:36:00] ERROR: api: Failed to connect to database
  [2024-01-15 10:37:00] FATAL: db: Connection pool exhausted
  [2024-01-15 10:38:00] INFO: web: Health check OK
  [2024-01-15 10:39:00] WARN: cache: Cache miss rate high
LOG

File.write("metrics.json", <<~JSON)
  {"timestamp": "2024-01-15 10:30:00", "level": "INFO", "service": "metrics", "message": "CPU usage 45%"}
  {"timestamp": "2024-01-15 10:31:00", "level": "WARN", "service": "metrics", "message": "Memory usage 80%"}
  {"timestamp": "2024-01-15 10:32:00", "level": "ERROR", "service": "metrics", "message": "Disk space low"}
JSON

# --- Run Monitor ---
monitor = SystemMonitor.new
monitor.add_source(LogSource.new("Application Log", "app.log"))
monitor.add_source(LogSource.new("Metrics", "metrics.json"))

monitor.collect
monitor.report

# Export reports
monitor.export(:json, "report.json")
monitor.export(:csv, "report.csv")
monitor.export(:html, "report.html")

# Benchmark
monitor.benchmark { monitor.collect }

# Cleanup
File.delete("app.log") if File.exist?("app.log")
File.delete("metrics.json") if File.exist?("metrics.json")
File.delete("report.json") if File.exist?("report.json")
File.delete("report.csv") if File.exist?("report.csv")
File.delete("report.html") if File.exist?("report.html")

puts "\nPROJECT-COMPLETE"
