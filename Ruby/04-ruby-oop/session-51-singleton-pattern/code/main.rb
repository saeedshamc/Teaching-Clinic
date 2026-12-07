# جلسه ۵۱ — Singleton Pattern Demo
puts "=== Singleton Pattern ==="

# singleton with new override
puts "\n--- Singleton with new Override ---"
class Singleton
  @instance = nil

  def self.new
    @instance ||= allocate.tap { |obj| obj.send(:initialize) }
  end

  private :initialize

  def initialize
    @data = {}
    puts "  Singleton created"
  end

  def [](key)
    @data[key]
  end

  def []=(key, value)
    @data[key] = value
  end
end

s1 = Singleton.new
s2 = Singleton.new
puts "s1.equal?(s2): #{s1.equal?(s2)}"
s1[:key] = "value"
puts "s2[:key]: #{s2[:key]}"

# singleton with instance method
puts "\n--- Singleton with instance Method ---"
class Config
  @instance = nil

  class << self
    def instance
      @instance ||= new
    end
  end

  def initialize
    @settings = {}
  end

  def [](key)
    @settings[key]
  end

  def []=(key, value)
    @settings[key] = value
  end
end

Config.instance[:debug] = true
puts "Config.instance[:debug]: #{Config.instance[:debug]}"
puts "Config.instance.equal?(Config.instance): #{Config.instance.equal?(Config.instance)}"

# thread-safe singleton
puts "\n--- Thread-Safe Singleton ---"
class ThreadSafeSingleton
  @instance = nil
  @mutex = Mutex.new

  class << self
    def instance
      return @instance if @instance
      @mutex.synchronize do
        @instance ||= new
      end
    end
  end

  def initialize
    @data = {}
  end

  def [](key)
    @data[key]
  end

  def []=(key, value)
    @data[key] = value
  end
end

# test thread safety
threads = 10.times.map do
  Thread.new do
    ThreadSafeSingleton.instance[:key] = "value"
  end
end
threads.each(&:join)
puts "ThreadSafeSingleton works"

# singleton with modules
puts "\n--- Singleton with Modules ---"
module SingletonMixin
  def self.included(base)
    base.class_eval do
      @instance = nil

      def self.instance
        @instance ||= new
      end
    end
  end
end

class Database
  include SingletonMixin

  def initialize
    @connection = nil
    puts "  Database connected"
  end

  def query(sql)
    puts "  Executing: #{sql}"
  end
end

db1 = Database.instance
db2 = Database.instance
puts "db1.equal?(db2): #{db1.equal?(db2)}"
db1.query("SELECT * FROM users")

# practical use cases
puts "\n--- Configuration Manager ---"
class Config2
  @instance = nil

  class << self
    def instance
      @instance ||= new
    end
  end

  def initialize
    @settings = load_settings
  end

  def [](key)
    @settings[key]
  end

  def []=(key, value)
    @settings[key] = value
  end

  private

  def load_settings
    {
      database: {host: "localhost", port: 5432},
      cache: {ttl: 300},
      logging: {level: :info}
    }
  end
end

Config2.instance[:database][:host] = "prod.db.com"
puts "Config2.instance[:database][:host]: #{Config2.instance[:database][:host]}"

# logger
puts "\n--- Logger ---"
class Logger
  @instance = nil

  class << self
    def instance
      @instance ||= new
    end
  end

  def initialize
    @logs = []
  end

  def log(level, message)
    @logs << {level: level, message: message, time: Time.now}
    puts "  [#{level.upcase}] #{message}"
  end

  def info(msg); log(:info, msg); end
  def error(msg); log(:error, msg); end
  def warn(msg); log(:warn, msg); end

  def all_logs
    @logs
  end
end

Logger.instance.info("Application started")
Logger.instance.error("Database error")
Logger.instance.warn("Memory usage high")
puts "  Total logs: #{Logger.instance.all_logs.size}"

# cache manager
puts "\n--- Cache Manager ---"
class Cache
  @instance = nil

  class << self
    def instance
      @instance ||= new
    end
  end

  def initialize
    @store = {}
    @ttl = 300
  end

  def get(key)
    entry = @store[key]
    return nil unless entry
    return nil if entry[:expires] < Time.now
    entry[:value]
  end

  def set(key, value, ttl = @ttl)
    @store[key] = {
      value: value,
      expires: Time.now + ttl
    }
  end

  def delete(key)
    @store.delete(key)
  end

  def clear
    @store.clear
  end
end

Cache.instance.set(:user, {name: "Alice"})
puts "Cache get: #{Cache.instance.get(:user).inspect}"
Cache.instance.set(:temp, "data", 0.1)  # 0.1 second TTL
sleep 0.2
puts "Cache expired: #{Cache.instance.get(:temp).inspect}"

puts "\nSESSION51-OK"
