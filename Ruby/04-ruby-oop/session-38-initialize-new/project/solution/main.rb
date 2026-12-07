# پروژهٔ جلسه ۳۸ — Configuration Manager Solution
puts "=== Configuration Manager ==="

class DatabaseConfig
  attr_reader :host, :port, :name, :user, :password

  def initialize(host:, port: 5432, name:, user:, password: nil)
    @host = host
    @port = port
    @name = name
    @user = user
    @password = password
    validate!
    freeze
  end

  private

  def validate!
    raise "Host required" if @host.nil? || @host.empty?
    raise "Name required" if @name.nil? || @name.empty?
    raise "User required" if @user.nil? || @user.empty?
    raise "Port must be positive" if @port <= 0
  end
end

class AppConfig
  attr_reader :name, :version, :debug, :database, :logging

  def initialize(name:, version:, debug: false, database: nil, logging: nil)
    @name = name
    @version = version
    @debug = debug
    @database = database
    @logging = logging || {level: "info", file: "app.log"}
    freeze
  end

  def to_h
    {
      name: @name,
      version: @version,
      debug: @debug,
      database: @database ? database_to_h : nil,
      logging: @logging
    }
  end

  private

  def database_to_h
    {
      host: @database.host,
      port: @database.port,
      name: @database.name,
      user: @database.user
    }
  end
end

class ConfigBuilder
  def initialize(name, version)
    @name = name
    @version = version
    @debug = false
    @db_host = nil
    @db_port = 5432
    @db_name = nil
    @db_user = nil
    @db_password = nil
    @log_level = "info"
    @log_file = "app.log"
  end

  def debug(value = true)
    @debug = value
    self
  end

  def database(host:, port: 5432, name:, user:, password: nil)
    @db_host = host
    @db_port = port
    @db_name = name
    @db_user = user
    @db_password = password
    self
  end

  def logging(level: "info", file: "app.log")
    @log_level = level
    @log_file = file
    self
  end

  def build
    db_config = if @db_host
      DatabaseConfig.new(
        host: @db_host,
        port: @db_port,
        name: @db_name,
        user: @db_user,
        password: @db_password
      )
    end

    AppConfig.new(
      name: @name,
      version: @version,
      debug: @debug,
      database: db_config,
      logging: {level: @log_level, file: @log_file}
    )
  end
end

# Build configs
puts "Configuration Manager:"

config1 = ConfigBuilder.new("MyApp", "1.0.0")
  .debug
  .database(host: "localhost", port: 5432, name: "mydb", user: "admin", password: "secret")
  .logging(level: "debug", file: "debug.log")
  .build

puts "\nConfig 1:"
puts config1.to_h.inspect

config2 = ConfigBuilder.new("SimpleApp", "2.0.0")
  .database(host: "prod.db.com", name: "prod", user: "app")
  .build

puts "\nConfig 2:"
puts config2.to_h.inspect

# Test frozen
puts "\nFrozen test:"
begin
  config1.instance_variable_set(:@name, "Hacked")
rescue RuntimeError => e
  puts "  Cannot modify frozen config: #{e.message}"
end

# Test validation
puts "\nValidation test:"
begin
  DatabaseConfig.new(host: "", name: "test", user: "admin")
rescue RuntimeError => e
  puts "  Validation error: #{e.message}"
end

puts "\nPROJECT-COMPLETE"
