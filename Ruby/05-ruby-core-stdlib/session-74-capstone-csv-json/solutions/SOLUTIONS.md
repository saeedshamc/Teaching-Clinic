# پاسخ تمرین‌های جلسه ۷۴

## آسان
```ruby
CSV.foreach(filename, headers: true) { |row| @data << row.to_h }
JSON.parse(File.read(filename))
```

### ۲. Filter/sort
```ruby
@data.select { |row| row["active"] == "true" }
@data.sort_by { |row| row["salary"].to_f }
```

## متوسط
```ruby
def validate_required(fields)
  @data.each do |row|
    fields.each do |field|
      raise "Missing #{field}" if row[field].nil?
    end
  end
end
```

### ۴. Aggregation
```ruby
def aggregate(field, operation)
  values = @data.map { |row| row[field].to_f }
  case operation
  when :sum then values.sum
  when :avg then values.sum / values.size
  when :min then values.min
  when :max then values.max
  end
end
```

### ۵. Export
```ruby
def to_csv
  CSV.generate(headers: true) do |csv|
    csv << @data.first.keys
    @data.each { |row| csv << row.values }
  end
end

def to_json
  JSON.pretty_generate(@data)
end
```

## سخت
```ruby
# ETL pipeline
def extract(filename)
  load_csv(filename)
end

def transform
  clean.select { |row| valid?(row) }.map { |row| normalize(row) }
end

def load(filename)
  File.write(filename, to_csv)
end
```

### ۷. Data cleaning
```ruby
def clean
  @data.map do |row|
    row.transform_values { |v| v.is_a?(String) ? v.strip : v }
  end
end
```

### ۸. Joins/pivots
```ruby
def join(other_data, key)
  @data.map do |row|
    match = other_data.find { |o| o[key] == row[key] }
    row.merge(match || {})
  end
end
```
