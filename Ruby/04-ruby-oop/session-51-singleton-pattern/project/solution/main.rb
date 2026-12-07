# پروژهٔ جلسه ۵۱ — Application Infrastructure Solution
puts "=== Application Infrastructure ==="

# Singleton module
module Singleton
  def self.included(base)
    base.class_eval do
      @instance = nil

      def self.instance
        @instance ||= new
      end
    end
  end
end

# Config singleton
class Config
  include Singleton

  def initialize
    @settings = {
      app_name: "MyApp",
      version: "1.0.0",
      environment: :development,
      database: {host: "localhost", port: 5432, name: "myapp"},
      cache: {ttl: 300, max_size: 1000},
      logging: {level: :info, file: "app.log"}
    }
  end

  def [](key)
    @settings[key]
  end

  def []=(key, value)
    @settings[key] = value
  end

  def database
    @settings[:database]
  end

  def cache
    @settings[:cache]
  end

  def logging
    @settings[:logging]
  end
end

# Logger singleton
class Logger
  include Singleton

  def initialize
    @logs = []
    @level = Config.instance.logging[:level]
  end

  def log(level, message)
    return if level_priority(level) < level_priority(@level)
    entry = {level: level, message: message, time: Time.now}
    @logs << entry
    puts "  [#{level.upcase}] #{message}"
  end

  def debug(msg); log(:debug, msg); end
  def info(msg); log(:info, msg); end
  def warn(msg); log(:warn, msg); end
  def error(msg); log(:error, msg); end

  def all_logs
    @logs
  end

  private

  def level_priority(level)
    {debug: 0, info: 1, warn: 2, error: 3}[level]
  end
end

# Cache singleton
class Cache
  include Singleton

  def initialize
    @store = {}
    @ttl = Config.instance.cache[:ttl]
    @max_size = Config.instance.cache[:max_size]
  end

  def get(key)
    entry = @store[key]
    return nil unless entry
    return nil if entry[:expires] < Time.now
    entry[:value]
  end

  def set(key, value, ttl = @ttl)
    evict_if_needed
    @store[key] = {value: value, expires: Time.now + ttl}
  end

  def delete(key)
    @store.delete(key)
  end

  def clear
    @store.clear
  end

  def size
    @store.size
  end

  private

  def evict_if_needed
    return unless @store.size >= @max_size
    # simple eviction: remove oldest
    oldest_key = @store.min_by { |_, v| v[:expires] }&.first
    @store.delete(oldest_key) if oldest_key
  end
end

# Database connection singleton
class Database
  include Singleton

  def initialize
    @connected = false
    @queries = []
  end

  def connect
    @connected = true
    Logger.instance.info("Database connected")
  end

  def disconnect
    @connected = false
    Logger.instance.info("Database disconnected")
  end

  def query(sql)
    raise "Not connected" unless @connected
    @queries << sql
    Logger.instance.info("Query: #{sql}")
    "result"
  end

  def connected?
    @connected
  end
end

# Test infrastructure
puts "Application Infrastructure:"
puts "App: #{Config.instance[:app_name]} v#{Config.instance[:version]}"
puts "Environment: #{Config.instance[:environment]}"

puts "\nLogging:"
Logger.instance.debug("Debug message")  # filtered by level
Logger.instance.info("Info message")
Logger.instance.warn("Warning message")
Logger.instance.error("Error message")

puts "\nCaching:"
Cache.instance.set(:user, {name: "Alice", age: 30})
puts "  User: #{Cache.instance.get(:user).inspect}"
Cache.instance.set(:session, "abc123", 0.1)
sleep 0.2
puts "  Expired session: #{Cache.instance.get(:session).inspect}"

puts "\nDatabase:"
db = Database.instance
db.connect
puts "  Connected: #{db.connected?}"
db.query("SELECT * FROM users")
db.query("SELECT * FROM posts")
db.disconnect
puts "  Connected: #{db.connected?}"

puts "\nSingleton verification:"
puts "  Config same: #{Config.instance.equal?(Config.instance)}"
puts "  Logger same: #{Logger.instance.equal?(Logger.instance)}"
puts "  Cache same: #{Cache.instance.equal?(Cache.instance)}"
puts "  Database same: #{Database.instance.equal?(Database.instance)}"

puts "\nPROJECT-COMPLETE"
