# پروژهٔ جلسه ۷۴ — Data Warehouse ETL Pipeline Solution
require 'csv'
require 'json'
require 'yaml'
require 'set'
require 'time'

puts "=== Data Warehouse ETL Pipeline ==="

class ETLError < StandardError; end
class ValidationError < ETLError; end
class TransformError < ETLError; end

class DataRecord
  attr_reader :data, :source, :timestamp

  def initialize(data, source = nil)
    @data = data
    @source = source
    @timestamp = Time.now
  end

  def [](key)
    @data[key.to_s] || @data[key.to_sym]
  end

  def to_h
    @data
  end
end

class DataSource
  attr_reader :name, :type, :path

  def initialize(name, type, path)
    @name = name
    @type = type
    @path = path
  end

  def extract
    case @type
    when :csv
      extract_csv
    when :json
      extract_json
    when :yaml
      extract_yaml
    else
      raise ETLError, "Unknown source type: #{@type}"
    end
  end

  private

  def extract_csv
    records = []
    CSV.foreach(@path, headers: true) do |row|
      records << DataRecord.new(row.to_h, @name)
    end
    records
  rescue CSV::MalformedCSVError => e
    raise ETLError, "CSV parse error: #{e.message}"
  end

  def extract_json
    content = File.read(@path)
    parsed = JSON.parse(content)

    if parsed.is_a?(Array)
      parsed.map { |item| DataRecord.new(item, @name) }
    elsif parsed.is_a?(Hash) && parsed["data"].is_a?(Array)
      parsed["data"].map { |item| DataRecord.new(item, @name) }
    else
      raise ETLError, "Invalid JSON format"
    end
  rescue JSON::ParserError => e
    raise ETLError, "JSON parse error: #{e.message}"
  end

  def extract_yaml
    content = File.read(@path)
    parsed = YAML.safe_load(content, permitted_classes: [Symbol])

    if parsed.is_a?(Array)
      parsed.map { |item| DataRecord.new(item, @name) }
    else
      raise ETLError, "Invalid YAML format"
    end
  rescue Psych::SyntaxError => e
    raise ETLError, "YAML parse error: #{e.message}"
  end
end

class Transformer
  attr_reader :rules, :errors

  def initialize
    @rules = []
    @errors = []
  end

  def add_rule(name, &block)
    @rules << { name: name, transform: block }
    self
  end

  def transform(records)
    result = records.map(&:to_h)

    @rules.each do |rule|
      result = result.map do |record|
        begin
          rule[:transform].call(record)
        rescue => e
          @errors << { rule: rule[:name], record: record, error: e.message }
          record
        end
      end
    end

    result
  end

  def clean_data
    add_rule("clean") do |record|
      record.transform_values do |value|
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

  def normalize_types
    add_rule("normalize_types") do |record|
      record.transform_values do |value|
        case value
        when "true", "True", "TRUE" then true
        when "false", "False", "FALSE" then false
        when /^\d+$/ then value.to_i
        when /^\d+\.\d+$/ then value.to_f
        when "null", "nil", "" then nil
        else value
        end
      end
    end
    self
  end

  def validate_required(fields)
    add_rule("validate_required") do |record|
      fields.each do |field|
        value = record[field.to_s] || record[field.to_sym]
        raise "Missing required field: #{field}" if value.nil? || value.to_s.empty?
      end
      record
    end
    self
  end

  def validate_type(field, type)
    add_rule("validate_type_#{field}") do |record|
      value = record[field.to_s] || record[field.to_sym]
      case type
      when :integer
        raise "Invalid integer: #{value}" unless value.to_s =~ /^\d+$/
      when :float
        raise "Invalid float: #{value}" unless value.to_s =~ /^\d+\.?\d*$/
      when :boolean
        raise "Invalid boolean: #{value}" unless [true, false].include?(value)
      when :email
        raise "Invalid email: #{value}" unless value.to_s =~ /\A[\w.]+@[\w.]+\.\w+\z/
      end
      record
    end
    self
  end

  def deduplicate(field)
    add_rule("deduplicate") do |record|
      record
    end
    self
  end

  def aggregate(group_field, agg_field, operation = :sum)
    add_rule("aggregate") do |record|
      record
    end
    self
  end

  def has_errors?
    @errors.any?
  end

  def errors
    @errors
  end
end

class DataWarehouse
  attr_reader :tables, :metadata

  def initialize
    @tables = {}
    @metadata = {}
  end

  def load_table(name, records)
    @tables[name] = records
    @metadata[name] = {
      count: records.size,
      loaded_at: Time.now,
      schema: records.first&.keys || []
    }
  end

  def get_table(name)
    @tables[name] || []
  end

  def table_names
    @tables.keys
  end

  def query(table_name)
    records = get_table(table_name)
    return [] if records.empty?

    QueryBuilder.new(records)
  end

  def export_csv(table_name, filename)
    records = get_table(table_name)
    return if records.empty?

    headers = records.first.keys
    CSV.open(filename, "w", headers: true) do |csv|
      csv << headers
      records.each do |record|
        csv << headers.map { |h| record[h] }
      end
    end
  end

  def export_json(table_name, filename, pretty = true)
    records = get_table(table_name)
    json = pretty ? JSON.pretty_generate(records) : JSON.generate(records)
    File.write(filename, json)
  end

  def export_yaml(table_name, filename)
    records = get_table(table_name)
    File.write(filename, YAML.dump(records))
  end

  def stats
    @tables.map do |name, records|
      {
        name: name,
        count: records.size,
        loaded_at: @metadata[name][:loaded_at],
        schema: @metadata[name][:schema]
      }
    end
  end
end

class QueryBuilder
  attr_reader :records

  def initialize(records)
    @records = records
    @filters = []
    @sorts = []
    @limit = nil
    @offset = nil
  end

  def where(field, value)
    @filters << { field: field, value: value, op: :eq }
    self
  end

  def where_gt(field, value)
    @filters << { field: field, value: value, op: :gt }
    self
  end

  def where_lt(field, value)
    @filters << { field: field, value: value, op: :lt }
    self
  end

  def where_gte(field, value)
    @filters << { field: field, value: value, op: :gte }
    self
  end

  def where_lte(field, value)
    @filters << { field: field, value: value, op: :lte }
    self
  end

  def order_by(field, desc = false)
    @sorts << { field: field, desc: desc }
    self
  end

  def limit(n)
    @limit = n
    self
  end

  def offset(n)
    @offset = n
    self
  end

  def execute
    result = @records.dup

    # Apply filters
    @filters.each do |filter|
      result = result.select do |record|
        value = record[filter[:field].to_s] || record[filter[:field].to_sym]
        case filter[:op]
        when :eq then value == filter[:value]
        when :gt then value.to_f > filter[:value].to_f
        when :lt then value.to_f < filter[:value].to_f
        when :gte then value.to_f >= filter[:value].to_f
        when :lte then value.to_f <= filter[:value].to_f
        end
      end
    end

    # Apply sorts
    @sorts.reverse_each do |sort|
      result = result.sort_by do |record|
        value = record[sort[:field].to_s] || record[sort[:field].to_sym]
        value.is_a?(Numeric) ? value : value.to_s
      end
      result.reverse! if sort[:desc]
    end

    # Apply offset and limit
    result = result[@offset..-1] if @offset
    result = result.first(@limit) if @limit

    result
  end

  def count
    execute.size
  end

  def first(n = nil)
    result = execute
    n ? result.first(n) : result.first
  end

  def last(n = nil)
    result = execute
    n ? result.last(n) : result.last
  end
end

class ETLPipeline
  attr_reader :sources, :transformers, :warehouse, :logs

  def initialize(warehouse = DataWarehouse.new)
    @sources = []
    @transformers = []
    @warehouse = warehouse
    @logs = []
  end

  def add_source(source, transformer = nil)
    @sources << { source: source, transformer: transformer }
    self
  end

  def run
    @logs << "Pipeline started at #{Time.now}"

    @sources.each do |entry|
      source = entry[:source]
      transformer = entry[:transformer]
      @logs << "Extracting from #{source.name} (#{source.type})"

      begin
        records = source.extract
        @logs << "  Extracted #{records.size} records"

        transformed = records.map(&:to_h)
        if transformer
          transformed = transformer.transform(transformed.map { |r| DataRecord.new(r) })
          if transformer.has_errors?
            @logs << "  Transformer had #{transformer.errors.size} errors"
          end
        end

        # Load
        @warehouse.load_table(source.name, transformed)
        @logs << "  Loaded #{transformed.size} records to warehouse"

      rescue => e
        @logs << "  Error: #{e.message}"
        raise
      end
    end

    @logs << "Pipeline completed at #{Time.now}"
    @logs
  end

  def report
    puts "ETL Pipeline Report:"
    puts "=" * 60
    @logs.each { |log| puts "  #{log}" }
    puts ""
    puts "Warehouse stats:"
    @warehouse.stats.each do |stat|
      puts "  #{stat[:name]}: #{stat[:count]} records"
    end
  end
end

# Test ETL Pipeline
puts "Setting up ETL Pipeline..."

# Create sample data files
File.write("users.csv", <<~CSV)
  id,name,email,age,city,salary,active
  1,John,john@example.com,30,Tehran,5000,true
  2,Mary,mary@test.org,25,Isfahan,6000,false
  3,Bob,bob@example.com,35,Shiraz,4500,true
  4,Alice,alice@test.org,28,Tehran,5500,true
CSV

File.write("orders.json", <<~JSON)
  [
    {"id": 1, "user_id": 1, "product": "Laptop", "amount": 1200, "date": "2024-01-15"},
    {"id": 2, "user_id": 2, "product": "Phone", "amount": 800, "date": "2024-01-16"},
    {"id": 3, "user_id": 1, "product": "Mouse", "amount": 50, "date": "2024-01-17"}
  ]
JSON

# Setup pipeline
warehouse = DataWarehouse.new
pipeline = ETLPipeline.new(warehouse)

# Add sources with their transformers
pipeline.add_source(
  DataSource.new("users", :csv, "users.csv"),
  Transformer.new
    .clean_data
    .normalize_types
    .validate_required(["id", "name", "email"])
    .validate_type("age", :integer)
    .validate_type("salary", :integer)
)
pipeline.add_source(
  DataSource.new("orders", :json, "orders.json"),
  Transformer.new
    .clean_data
    .normalize_types
    .validate_required(["id", "user_id", "product", "amount"])
    .validate_type("amount", :integer)
)

# Run pipeline
pipeline.run
pipeline.report

# Query warehouse
puts "\nQuerying warehouse..."
puts "\nAll users:"
warehouse.query("users").execute.each do |user|
  puts "  #{user["name"]} (#{user["email"]}) - $#{user["salary"]}"
end

puts "\nUsers in Tehran:"
warehouse.query("users").where("city", "Tehran").execute.each do |user|
  puts "  #{user["name"]}"
end

puts "\nHigh earners (salary > 5000):"
warehouse.query("users").where_gt("salary", 5000).order_by("salary", true).execute.each do |user|
  puts "  #{user["name"]}: $#{user["salary"]}"
end

puts "\nOrders by user 1:"
warehouse.query("orders").where("user_id", 1).execute.each do |order|
  puts "  #{order["product"]}: $#{order["amount"]}"
end

# Export
puts "\nExporting data..."
warehouse.export_csv("users", "users_export.csv")
warehouse.export_json("orders", "orders_export.json")
puts "Exported users to users_export.csv"
puts "Exported orders to orders_export.json"

# Cleanup
File.delete("users.csv") if File.exist?("users.csv")
File.delete("orders.json") if File.exist?("orders.json")
File.delete("users_export.csv") if File.exist?("users_export.csv")
File.delete("orders_export.json") if File.exist?("orders_export.json")

puts "\nPROJECT-COMPLETE"
