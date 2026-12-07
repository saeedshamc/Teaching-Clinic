# جلسه ۷۲ — Capstone: Config Parser

## اهداف یادگیری
- INI-style config file parsing
- Nested config sections
- Type inference (string، integer، boolean، array)
- Config validation
- Default values و overrides
- Environment variable substitution
- Export به various formats

## پروژهٔ Capstone

یک config parser کامل بسازید که:
- INI-style format را parse کند
- Sections و key-value pairs را پشتیبانی کند
- Type inference انجام دهد
- Validation rules داشته باشد
- Environment variables را substitute کند
- Export به JSON/YAML انجام دهد
- Error reporting با line numbers داشته باشد

## Config Format

```ini
# Application Configuration
[app]
name = MyApp
version = 1.0.0
debug = true
port = 3000

[database]
host = localhost
port = 5432
name = myapp_db
user = admin
password = ${DB_PASSWORD}

[server]
host = 0.0.0.0
port = ${SERVER_PORT:-8080}
workers = 4
timeout = 30

[features]
feature_a = true
feature_b = false
tags = [web, api, v2]
```

## Implementation

```ruby
require 'json'
require 'yaml'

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
      # Array
      items = $1.split(",").map(&:strip)
      items.map { |item| parse_value(item, line_num) }
    when /^"(.*)"$/
      # Quoted string
      $1
    when /^'(.*)'$/
      # Single-quoted string
      $1
    else
      # Plain string
      value
    end
  end

  def substitute_env_vars(value)
    # ${VAR} or ${VAR:-default}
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
    # Add validation logic here
    # For example: required fields, type checking, etc.
  end
end

# Usage
parser = ConfigParser.new
config_content = <<~CONFIG
  [app]
  name = MyApp
  version = 1.0.0
  debug = true
  port = 3000

  [database]
  host = localhost
  port = 5432
  name = myapp_db
  password = ${DB_PASSWORD:-secret}

  [server]
  host = 0.0.0.0
  port = ${SERVER_PORT:-8080}
  workers = 4
  timeout = 30
CONFIG

data = parser.parse(config_content)
puts "Sections: #{parser.sections.inspect}"
puts "App name: #{parser.get("app", "name")}"
puts "App debug: #{parser.get("app", "debug")}"
puts "DB password: #{parser.get("database", "password")}"
puts "Server port: #{parser.get("server", "port")}"
puts "Errors: #{parser.errors.inspect}"

# Export
puts "\nJSON:"
puts parser.to_json

puts "\nYAML:"
puts parser.to_yaml
```

## کد این جلسه

`code/main.rb` — دمو config parser.
