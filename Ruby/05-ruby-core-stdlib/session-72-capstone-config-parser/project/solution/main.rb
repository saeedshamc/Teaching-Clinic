# پروژهٔ جلسه ۷۲ — Application Configuration Manager Solution
require 'json'
require 'yaml'
require 'digest'

puts "=== Application Configuration Manager ==="

class ConfigError < StandardError; end
class ValidationError < ConfigError; end
class ParseError < ConfigError; end

class ConfigValidator
  attr_reader :rules, :errors

  def initialize
    @rules = {}
    @errors = []
  end

  def require(section, key, type = nil)
    @rules[[section, key]] = { type: type, required: true }
  end

  def optional(section, key, type = nil)
    @rules[[section, key]] = { type: type, required: false }
  end

  def validate(config)
    @errors = []

    @rules.each do |(section, key), rule|
      value = config.get(section, key)

      if value.nil?
        @errors << "Missing required: #{section}.#{key}" if rule[:required]
        next
      end

      if rule[:type]
        types = Array(rule[:type])
        unless types.any? { |t| value.is_a?(t) }
          @errors << "Invalid type for #{section}.#{key}: expected #{types.join(" or ")}, got #{value.class}"
        end
      end
    end

    @errors.empty?
  end
end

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

    @data
  end

  def parse_file(filename)
    content = File.read(filename)
    parse(content)
  rescue Errno::ENOENT
    @errors << { line: 0, message: "File not found: #{filename}" }
    @data
  end

  def parse_json(content)
    @data = JSON.parse(content, symbolize_names: true)
    @errors = []
    @data
  rescue JSON::ParserError => e
    @errors << { line: 0, message: "JSON parse error: #{e.message}" }
    @data
  end

  def parse_yaml(content)
    @data = YAML.safe_load(content, permitted_classes: [Symbol])
    @errors = []
    @data
  rescue Psych::SyntaxError => e
    @errors << { line: 0, message: "YAML parse error: #{e.message}" }
    @data
  end

  def get(section, key, default = nil)
    section_data = @data[section] || @data[section.to_sym]
    return default unless section_data

    if section_data.key?(key)
      section_data[key]
    elsif section_data.key?(key.to_sym)
      section_data[key.to_sym]
    else
      default
    end
  end

  def get_section(section)
    @data[section] || @data[section.to_sym] || {}
  end

  def sections
    @data.keys
  end

  def merge(other)
    deep_merge(@data, other.to_h)
  end

  def diff(other)
    deep_diff(@data, other.to_h)
  end

  def deep_diff(hash1, hash2, prefix = "")
    result = {}
    all_keys = (hash1.keys + hash2.keys).uniq

    all_keys.each do |key|
      path = prefix.empty? ? key.to_s : "#{prefix}.#{key}"
      val1 = hash1[key]
      val2 = hash2[key]

      if val1.is_a?(Hash) && val2.is_a?(Hash)
        result.merge!(deep_diff(val1, val2, path))
      elsif val1 != val2
        result[path] = { current: val1, other: val2 }
      end
    end

    result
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

  def checksum
    Digest::SHA256.hexdigest(@data.to_json)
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

      parsed_value = parse_value(value)
      @data[@current_section][key] = parsed_value
    else
      @errors << { line: line_num, message: "Invalid line format" }
    end
  end

  def parse_value(value)
    value = substitute_env_vars(value)

    case value
    when /^true$/i then true
    when /^false$/i then false
    when /^null$/i, /^nil$/i then nil
    when /^\d+$/ then value.to_i
    when /^\d+\.\d+$/ then value.to_f
    when /^\[(.+)\]$/
      $1.split(",").map { |item| parse_value(item.strip) }
    when /^"(.*)"$/ then $1
    when /^'(.*)'$/ then $1
    else value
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

  def deep_merge(hash1, hash2)
    hash1.merge(hash2) do |_key, old_val, new_val|
      if old_val.is_a?(Hash) && new_val.is_a?(Hash)
        deep_merge(old_val, new_val)
      else
        new_val
      end
    end
  end
end

class ConfigManager
  attr_reader :configs, :validator

  def initialize
    @configs = {}
    @validator = ConfigValidator.new
  end

  def load(name, content, format = :ini)
    parser = ConfigParser.new

    case format
    when :ini
      parser.parse(content)
    when :json
      parser.parse_json(content)
    when :yaml
      parser.parse_yaml(content)
    end

    @configs[name] = parser
    parser
  end

  def load_file(name, filename, format = :ini)
    content = File.read(filename)
    load(name, content, format)
  rescue Errno::ENOENT => e
    raise ConfigError, "Failed to load config file: #{e.message}"
  end

  def get(name, section, key, default = nil)
    config = @configs[name]
    return default unless config

    config.get(section, key, default)
  end

  def merge_configs(*names)
    base = @configs[names.first]
    return base unless base

    result = ConfigParser.new
    result.instance_variable_set(:@data, Marshal.load(Marshal.dump(base.to_h)))

    names[1..-1].each do |name|
      config = @configs[name]
      next unless config

      merged = result.merge(config)
      result.instance_variable_set(:@data, merged)
    end

    result
  end

  def validate(name)
    config = @configs[name]
    return false unless config

    @validator.validate(config)
  end

  def errors(name)
    config = @configs[name]
    return [] unless config

    @validator.errors + config.errors
  end

  def reload(name, content, format = :ini)
    @configs.delete(name)
    load(name, content, format)
  end

  def all_configs
    @configs.keys
  end
end

# Test config manager
puts "Loading configurations..."

manager = ConfigManager.new

# Load base config
dev_config = <<~CONFIG
  [app]
  name = MyApp
  version = 1.0.0
  debug = true
  port = 3000

  [database]
  host = localhost
  port = 5432
  name = myapp_dev
CONFIG

prod_config = <<~CONFIG
  [app]
  name = MyApp
  version = 1.0.0
  debug = false
  port = 8080

  [database]
  host = prod-db.example.com
  port = 5432
  name = myapp_prod
  password = ${DB_PASSWORD}
CONFIG

# Load configs
manager.load("dev", dev_config, :ini)
manager.load("prod", prod_config, :ini)

puts "Loaded configs: #{manager.all_configs.inspect}"

# Get values
puts "\nDev config:"
puts "  App name: #{manager.get("dev", "app", "name")}"
puts "  App debug: #{manager.get("dev", "app", "debug")}"
puts "  DB host: #{manager.get("dev", "database", "host")}"

puts "\nProd config:"
puts "  App name: #{manager.get("prod", "app", "name")}"
puts "  App debug: #{manager.get("prod", "app", "debug")}"
puts "  DB host: #{manager.get("prod", "database", "host")}"
puts "  DB password: #{manager.get("prod", "database", "password", "not set")}"

# Merge configs
puts "\nMerging dev + prod overrides:"
merged = manager.merge_configs("dev", "prod")
puts "  App debug: #{merged.get("app", "debug")}"
puts "  DB name: #{merged.get("database", "name")}"

# Validation
puts "\nValidation:"
manager.validator.require("app", "name", String)
manager.validator.require("app", "version", String)
manager.validator.require("database", "host", String)
manager.validator.optional("app", "debug", [TrueClass, FalseClass])
manager.validator.optional("app", "port", Integer)

puts "Dev valid: #{manager.validate("dev")}"
puts "Prod valid: #{manager.validate("prod")}"
puts "Dev errors: #{manager.errors("dev").inspect}"
puts "Prod errors: #{manager.errors("prod").inspect}"

# Config diffing
puts "\nConfig diff (dev vs prod):"
diff = manager.configs["dev"].diff(manager.configs["prod"])
diff.each do |path, values|
  puts "  #{path}: #{values[:current].inspect} -> #{values[:other].inspect}"
end

# Hot reload
puts "\nHot reload:"
new_config = <<~CONFIG
  [app]
  name = MyApp
  version = 2.0.0
  debug = false
  port = 9090
CONFIG

manager.reload("dev", new_config, :ini)
puts "Reloaded dev config:"
puts "  Version: #{manager.get("dev", "app", "version")}"
puts "  Port: #{manager.get("dev", "app", "port")}"

# Checksum
puts "\nConfig checksums:"
manager.all_configs.each do |name|
  puts "  #{name}: #{manager.configs[name].checksum[0..15]}..."
end

puts "\nPROJECT-COMPLETE"
