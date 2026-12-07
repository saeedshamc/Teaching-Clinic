# پاسخ تمرین‌های جلسه ۷۳

## آسان
```ruby
def parse(line)
  match = line.match(/^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}) (\w+) \[(\w+)\] (.+)$/)
  return nil unless match
  LogEntry.new(Time.parse(match[1]), match[2], match[3], match[4])
end
```

### ۲. Filter
```ruby
entries.select(&:error?)
entries.select { |e| e.level == "WARN" }
```

## متوسط
```ruby
def detect_format(line)
  return :json if line.start_with?("{")
  return :custom if line =~ /^\[.+?\]/
  :standard
end
```

### ۴. Statistics
```ruby
def stats
  {
    total: @entries.size,
    errors: @entries.count(&:error?),
    by_source: @entries.group_by(&:source).transform_values(&:size)
  }
end
```

### ۵. Time analysis
```ruby
def time_series(interval = :hour)
  @entries.group_by do |e|
    e.timestamp.strftime("%Y-%m-%d %H:00")
  end.transform_values(&:size)
end
```

## سخت
```ruby
def error_patterns
  @entries.select(&:error?).group_by(&:message).transform_values(&:size)
end
```

### ۷. Real-time
```ruby
def process_stream(io)
  io.each_line do |line|
    entry = parse(line)
    handle_entry(entry) if entry
  end
end
```

### ۸. Export
```ruby
def export_json
  @entries.map(&:to_h).to_json
end

def export_csv
  CSV.generate do |csv|
    csv << ["timestamp", "level", "source", "message"]
    @entries.each { |e| csv << [e.timestamp, e.level, e.source, e.message] }
  end
end
```
