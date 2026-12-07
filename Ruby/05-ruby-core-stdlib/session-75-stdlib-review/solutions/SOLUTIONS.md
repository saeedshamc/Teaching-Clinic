# پاسخ تمرین‌های جلسه ۷۵

## آسان
```ruby
require 'date'
def business_days_between(start_date, end_date)
  days = 0
  d = start_date
  while d < end_date
    days += 1 unless [0, 6].include?(d.wday) # weekends
    d += 1
  end
  days
end
puts business_days_between(Date.new(2024,1,1), Date.new(2024,1,31))
```

## متوسط
```ruby
# Log parser
LOG_PATTERN = /\[(?<time>[^\]]+)\]\s+(?<level>\w+):\s+(?<message>.+)/
def parse_log(line)
  m = LOG_PATTERN.match(line)
  return nil unless m
  { time: Time.parse(m[:time]), level: m[:level], message: m[:message] }
end
```

### ۴. CSV → JSON
```ruby
require 'csv'; require 'json'
rows = CSV.read("input.csv", headers: true).map(&:to_h)
File.write("output.json", JSON.pretty_generate(rows))
```

### ۵. Sort benchmark
```ruby
require 'benchmark'
array = (1..100000).to_a.shuffle
Benchmark.bm do |x|
  x.report("sort")    { array.sort }
  x.report("sort_by") { array.sort_by { |i| -i } }
  x.report("min")     { array.min }
end
```

## سخت
```ruby
# ETL pipeline skeleton
class ETL
  def initialize
    @errors = []
  end

  def extract(source)
    case source[:type]
    when :csv then CSV.read(source[:path], headers: true).map(&:to_h)
    when :json then JSON.parse(File.read(source[:path]))
    end
  end

  def transform(records, &block)
    records.map(&block)
  end

  def load(records, format, path)
    case format
    when :csv then CSV.open(path, "w") { |c| records.each { |r| c << r.values } }
    when :json then File.write(path, JSON.pretty_generate(records))
    end
  end

  def run(sources)
    sources.each do |src|
      records = extract(src)
      transformed = transform(records) { |r| clean_record(r) }
      load(transformed, src[:output_format], src[:output_path])
    rescue => e
      @errors << { source: src[:name], error: e.message }
    end
    @errors
  end

  private
  def clean_record(r)
    r.transform_values { |v| v.is_a?(String) ? v.strip : v }
  end
end
```

### ۷. System Monitor
```ruby
class Monitor
  def initialize
    @metrics = Hash.new(0)
    @errors = []
  end

  def record(metric, value = 1)
    @metrics[metric] += value
  end

  def error(msg)
    @errors << { time: Time.now, message: msg }
  end

  def report
    puts "=== System Report ==="
    @metrics.sort_by { |_,v| -v }.each { |k,v| puts "  #{k}: #{v}" }
    puts "  Errors: #{@errors.size}"
  end
end
```

### ۸. Pattern matching validation
```ruby
def validate_config(config)
  case config
  in { version: Integer => v, database: { host: String, port: Integer } }
    :valid
  in { version: _ }
    :invalid_version
  else
    :invalid_structure
  end
end
```
