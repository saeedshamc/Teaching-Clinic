# جلسه ۷۲ — Config Parser Demo
require 'json'
require 'yaml'

puts "=== Config Parser ==="

class ConfigParser
  attr_reader :data, :errors

  def initialize
    @data = {}
    @errors = []
    @current_section = nil
  end

  def parse(content)
    @data = {}
    @errors = []
    @current_section = nil

    content.each_line.with_index(1) do |line, line_num|
      parse_line(line.strip, line_num)
    end

    validate
    @data
  end

  def parse_file(filename)
    content = File.read(filename)
    parse(content)
  rescue Errno::ENOENT
    @errors << { line: 0, message: "File not found: #{filename}" }
    @data
  end

  def get(section, key, default = nil)
    section_data = @data[section]
    return default unless section_data

    value = section_data[key]
    value.nil? ? default : value
  end

  def get_section(section)
    @data[section] || {}
  end

  def sections
    @data.keys
  end

  def to_json
    JSON.pretty_generate(@data)
  end

  def to_yaml
    YAML.dump(@data)
  end

  def to_h
    @data
  end

  def has_errors?
    @errors.any?
  end

  private

  def parse_line(line, line_num)
    return if line.empty? || line.start_with?("#", ";")

    if line =~ /^\[(.+)\]$/
      @current_section = $1.strip
      @data[@current_section] ||= {}
    elsif line =~ /^([^=]+)=(.*)$/
      key = $1.strip
      value = $2.strip

      unless @current_section
        @errors << { line: line_num, message: "Key-value pair outside section" }
        return
      end

      parsed_value = parse_value(value, line_num)
      @data[@current_section][key] = parsed_value
    else
      @errors << { line: line_num, message: "Invalid line format" }
    end
  end

  def parse_value(value, line_num)
    # Environment variable substitution
    value = substitute_env_vars(value)

    # Type inference
    case value
    when /^true$/i
      true
    when /^false$/i
      false
    when /^null$/i, /^nil$/i
      nil
    when /^\d+$/
      value.to_i
    when /^\d+\.\d+$/
      value.to_f
    when /^\[(.+)\]$/
      items = $1.split(",").map(&:strip)
      items.map { |item| parse_value(item, line_num) }
    when /^"(.*)"$/
      $1
    when /^'(.*)'$/
      $1
    else
      value
    end
  end

  def substitute_env_vars(value)
    value.gsub(/\$\{([^}]+)\}/) do |match|
      var_spec = $1
      if var_spec.include?(":-")
        var_name, default = var_spec.split(":-", 2)
        ENV[var_name] || default
      else
        ENV[var_spec] || match
      end
    end
  end

  def validate
    # validation logic
  end
end

# Test config
config_content = <<~CONFIG
  # Application Configuration
  [app]
  name = MyApp
  version = 1.0.0
  debug = true
  port = 3000
  timeout = 30.5

  [database]
  host = localhost
  port = 5432
  name = myapp_db
  user = admin
  password = ${DB_PASSWORD:-secret}
  ssl = true

  [server]
  host = 0.0.0.0
  port = ${SERVER_PORT:-8080}
  workers = 4
  timeout = 30
  tags = [web, api, v2]

  [features]
  feature_a = true
  feature_b = false
  feature_c = null
  quoted = "hello world"
  single = 'single quoted'
CONFIG

parser = ConfigParser.new
data = parser.parse(config_content)

puts "Sections: #{parser.sections.inspect}"
puts "Errors: #{parser.errors.inspect}"

puts "\nApp section:"
parser.get_section("app").each do |key, value|
  puts "  #{key}: #{value.inspect} (#{value.class})"
end

puts "\nDatabase section:"
parser.get_section("database").each do |key, value|
  puts "  #{key}: #{value.inspect} (#{value.class})"
end

puts "\nServer section:"
parser.get_section("server").each do |key, value|
  puts "  #{key}: #{value.inspect} (#{value.class})"
end

puts "\nFeatures section:"
parser.get_section("features").each do |key, value|
  puts "  #{key}: #{value.inspect} (#{value.class})"
end

# Test get with default
puts "\nGet with default:"
puts "  app.name: #{parser.get("app", "name")}"
puts "  app.missing: #{parser.get("app", "missing", "default")}"
puts "  missing_section.key: #{parser.get("missing", "key", "default")}"

# Export
puts "\nJSON export:"
puts parser.to_json

puts "\nYAML export:"
puts parser.to_yaml

# Test file parsing
puts "\n--- File Parsing ---"
File.write("test_config.ini", config_content)
parser2 = ConfigParser.new
parser2.parse_file("test_config.ini")
puts "File sections: #{parser2.sections.inspect}"
puts "File app name: #{parser2.get("app", "name")}"
File.delete("test_config.ini")

# Test error handling
puts "\n--- Error Handling ---"
invalid_config = <<~CONFIG
  invalid line without section
  [app]
  key = value
  another invalid line
CONFIG

parser3 = ConfigParser.new
parser3.parse(invalid_config)
puts "Errors: #{parser3.errors.inspect}"

puts "\nSESSION72-OK"
