# جلسه ۷۴ — Capstone: CSV + JSON Processor

## اهداف یادگیری
- CSV و JSON processing عمیق
- Data transformation بین formats
- Data validation و cleaning
- Aggregation و statistics
- Export به various formats
- ETL (Extract، Transform، Load) patterns

## پروژهٔ Capstone

یک data processor بسازید که:
- CSV و JSON را بخواند و بنویسد
- Data را بین formats transform کند
- Validation و cleaning انجام دهد
- Aggregation و statistics محاسبه کند
- Export به various formats انجام دهد
- ETL pipeline پشتیبانی کند

## Data Formats

```csv
# input.csv
id,name,age,city,salary,active
1,John,30,Tehran,5000,true
2,Mary,25,Isfahan,6000,false
3,Bob,35,Shiraz,4500,true
```

```json
// input.json
[
  {"id": 1, "name": "John", "age": 30, "city": "Tehran", "salary": 5000, "active": true},
  {"id": 2, "name": "Mary", "age": 25, "city": "Isfahan", "salary": 6000, "active": false},
  {"id": 3, "name": "Bob", "age": 35, "city": "Shiraz", "salary": 4500, "active": true}
]
```

## Implementation

```ruby
require 'csv'
require 'json'

class DataProcessor
  attr_reader :data, @errors

  def initialize
    @data = []
    @errors = []
  end

  # Load methods
  def load_csv(filename, options = {})
    @data = []
    @errors = []

    CSV.foreach(filename, headers: true, **options) do |row|
      record = row.to_h
      @data << record
    end

    @data
  rescue CSV::MalformedCSVError => e
    @errors << { type: :parse_error, message: e.message }
    @data
  end

  def load_json(filename)
    @data = []
    @errors = []

    content = File.read(filename)
    parsed = JSON.parse(content)

    if parsed.is_a?(Array)
      @data = parsed
    elsif parsed.is_a?(Hash) && parsed["data"].is_a?(Array)
      @data = parsed["data"]
    else
      @errors << { type: :parse_error, message: "Expected array or object with data array" }
    end

    @data
  rescue JSON::ParserError => e
    @errors << { type: :parse_error, message: e.message }
    @data
  end

  def load_csv_string(content, options = {})
    @data = []
    @errors = []

    CSV.parse(content, headers: true, **options) do |row|
      @data << row.to_h
    end

    @data
  rescue CSV::MalformedCSVError => e
    @errors << { type: :parse_error, message: e.message }
    @data
  end

  def load_json_string(content)
    @data = []
    @errors = []

    parsed = JSON.parse(content)

    if parsed.is_a?(Array)
      @data = parsed
    elsif parsed.is_a?(Hash) && parsed["data"].is_a?(Array)
      @data = parsed["data"]
    else
      @errors << { type: :parse_error, message: "Expected array or object with data array" }
    end

    @data
  rescue JSON::ParserError => e
    @errors << { type: :parse_error, message: e.message }
    @data
  end

  # Transform methods
  def map(&block)
    @data = @data.map(&block)
    self
  end

  def select(&block)
    @data = @data.select(&block)
    self
  end

  def reject(&block)
    @data = @data.reject(&block)
    self
  end

  def where(field, value)
    @data = @data.select { |row| row[field.to_s] == value || row[field.to_sym] == value }
    self
  end

  def where_eq(field, value)
    where(field, value)
  end

  def where_gt(field, value)
    @data = @data.select do |row|
      val = row[field.to_s] || row[field.to_sym]
      val && val.to_f > value.to_f
    end
    self
  end

  def where_lt(field, value)
    @data = @data.select do |row|
      val = row[field.to_s] || row[field.to_sym]
      val && val.to_f < value.to_f
    end
    self
  end

  def order_by(field, desc = false)
    sorted = @data.sort_by do |row|
      val = row[field.to_s] || row[field.to_sym]
      val.is_a?(Numeric) ? val : val.to_s
    end
    sorted.reverse! if desc
    @data = sorted
    self
  end

  def group_by(field)
    @data.group_by { |row| row[field.to_s] || row[field.to_sym] }
  end

  def aggregate(field, operation = :sum)
    values = @data.map { |row| row[field.to_s] || row[field.to_sym] }.compact

    case operation
    when :sum
      values.sum { |v| v.to_f }
    when :avg, :mean
      values.sum { |v| v.to_f } / values.size
    when :min
      values.min
    when :max
      values.max
    when :count
      values.size
    when :median
      sorted = values.map(&:to_f).sort
      mid = sorted.size / 2
      sorted.size.odd? ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2.0
    else
      raise ArgumentError, "Unknown operation: #{operation}"
    end
  end

  # Validation methods
  def validate(&block)
    @data.each_with_index do |row, index|
      begin
        block.call(row)
      rescue => e
        @errors << { type: :validation_error, row: index, message: e.message }
      end
    end
    self
  end

  def validate_required(fields)
    validate do |row|
      fields.each do |field|
        value = row[field.to_s] || row[field.to_sym]
        raise "Missing required field: #{field}" if value.nil? || value.to_s.empty?
      end
    end
  end

  def validate_type(field, type)
    validate do |row|
      value = row[field.to_s] || row[field.to_sym]
      case type
      when :integer
        raise "Invalid integer: #{value}" unless value.to_s =~ /^\d+$/
      when :float
        raise "Invalid float: #{value}" unless value.to_s =~ /^\d+\.?\d*$/
      when :boolean
        raise "Invalid boolean: #{value}" unless ["true", "false", true, false].include?(value)
      when :email
        raise "Invalid email: #{value}" unless value.to_s =~ /\A[\w.]+@[\w.]+\.\w+\z/
      end
    end
  end

  # Cleaning methods
  def clean
    @data = @data.map do |row|
      row.transform_values do |value|
        case value
        when String
          value.strip.gsub(/\s+/, " ")
        else
          value
        end
      end
    end
    self
  end

  def remove_empty_rows
    @data = @data.reject do |row|
      row.values.all? { |v| v.nil? || v.to_s.empty? }
    end
    self
  end

  def deduplicate(field)
    seen = Set.new
    @data = @data.reject do |row|
      value = row[field.to_s] || row[field.to_sym]
      if seen.include?(value)
        true
      else
        seen << value
        false
      end
    end
    self
  end

  # Export methods
  def to_csv(filename = nil)
    headers = @data.first&.keys || []

    csv = CSV.generate(headers: true) do |csv|
      csv << headers
      @data.each do |row|
        csv << headers.map { |h| row[h.to_s] || row[h.to_sym] }
      end
    end

    if filename
      File.write(filename, csv)
    else
      csv
    end
  end

  def to_json(filename = nil, pretty = true)
    json = pretty ? JSON.pretty_generate(@data) : JSON.generate(@data)

    if filename
      File.write(filename, json)
    else
      json
    end
  end

  def to_yaml(filename = nil)
    yaml = YAML.dump(@data)

    if filename
      File.write(filename, yaml)
    else
      yaml
    end
  end

  def to_a
    @data
  end

  def size
    @data.size
  end

  def empty?
    @data.empty?
  end

  def has_errors?
    @errors.any?
  end
end

# Sample data
csv_content = <<~CSV
  id,name,age,city,salary,active
  1,John,30,Tehran,5000,true
  2,Mary,25,Isfahan,6000,false
  3,Bob,35,Shiraz,4500,true
  4,Alice,28,Tehran,5500,true
  5,Charlie,32,Isfahan,4800,false
CSV

json_content = <<~JSON
  [
    {"id": 1, "name": "John", "age": 30, "city": "Tehran", "salary": 5000, "active": true},
    {"id": 2, "name": "Mary", "age": 25, "city": "Isfahan", "salary": 6000, "active": false},
    {"id": 3, "name": "Bob", "age": 35, "city": "Shiraz", "salary": 4500, "active": true}
  ]
JSON

puts "=== Data Processor ==="

# Load CSV
puts "\n--- CSV Processing ---"
processor = DataProcessor.new
processor.load_csv_string(csv_content)
puts "Loaded #{processor.size} records"

# Validation
processor.validate_required(["id", "name", "age"])
processor.validate_type("age", :integer)
processor.validate_type("salary", :integer)
puts "Errors: #{processor.errors.inspect}"

# Transform
active_users = processor.where("active", "true")
puts "Active users: #{active_users.size}"

# Group by city
groups = processor.group_by("city")
groups.each do |city, users|
  avg_salary = users.sum { |u| u["salary"].to_f } / users.size
  puts "  #{city}: #{users.size} users, avg salary: $#{avg_salary.round(2)}"
end

# Export to JSON
puts "\n--- Export to JSON ---"
json = processor.to_json
puts json[0..200]

# Load JSON
puts "\n--- JSON Processing ---"
processor2 = DataProcessor.new
processor2.load_json_string(json_content)
puts "Loaded #{processor2.size} records"

# Transform JSON to CSV
puts "\n--- Transform JSON to CSV ---"
csv = processor2.to_csv
puts csv

# Load CSV and export to YAML
puts "\n--- Export to YAML ---"
processor3 = DataProcessor.new
processor3.load_csv_string(csv_content)
yaml = processor3.to_yaml
puts yaml[0..200]

# Aggregation
puts "\n--- Aggregation ---"
puts "Total salary: $#{processor.aggregate("salary", :sum)}"
puts "Average salary: $#{processor.aggregate("salary", :avg).round(2)}"
puts "Min salary: $#{processor.aggregate("salary", :min)}"
puts "Max salary: $#{processor.aggregate("salary", :max)}"
puts "Count: #{processor.aggregate("salary", :count)}"
puts "Median salary: $#{processor.aggregate("salary", :median).round(2)}"

# Filtering and sorting
puts "\n--- Filtering and Sorting ---"
high_earners = processor.where_gt("salary", 5000).order_by("salary", true)
puts "High earners (salary > 5000):"
high_earners.each do |user|
  puts "  #{user["name"]}: $#{user["salary"]}"
end

puts "\nSESSION74-OK"
