# پاسخ تمرین‌های جلسه ۱۹

## آسان
```ruby
require 'json'
data = '{"name": "Alice"}'
parsed = JSON.parse(data)
json = JSON.generate(parsed)
```

### ۲. YAML
```ruby
require 'yaml'
yaml = YAML.dump({ name: "Alice" })
parsed = YAML.load(yaml)
```

## متوسط
```ruby
require 'csv'
CSV.open("data.csv", "w") do |csv|
  csv << ["name", "age"]
  csv << ["Alice", 30]
end
```

### ۴. Error handling
```ruby
begin
  JSON.parse("invalid")
rescue JSON::ParserError => e
  puts "JSON error"
end
```

## سخت
```ruby
# JSON with symbols
parsed = JSON.parse(json, symbolize_names: true)
```

### ۶. CSV streaming
```ruby
CSV.foreach("large.csv", headers: true) do |row|
  process(row)
end
```
