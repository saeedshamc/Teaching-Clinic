# جلسه ۵۱ — Singleton Pattern

## اهداف یادگیری
- Singleton pattern چیست
- پیاده‌سازی با `new` override
- پیاده‌سازی با `instance` class method
- Thread-safe singleton
- Singleton با modules
- Practical use cases

## Singleton چیست؟

Singleton pattern تضمین می‌کند که یک class فقط **یک instance** داشته باشد و دسترسی global به آن instance فراهم کند.

## پیاده‌سازی با new Override

```ruby
class Singleton
  @instance = nil

  # override new برای برگرداندن همان instance
  def self.new
    @instance ||= allocate.tap { |obj| obj.send(:initialize) }
  end

  private :initialize

  def initialize
    @data = {}
    puts "Singleton created"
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
puts s1.equal?(s2)  # => true

s1[:key] = "value"
puts s2[:key]  # => value
```

## پیاده‌سازی با instance Method

```ruby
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
puts Config.instance[:debug]  # => true
puts Config.instance.equal?(Config.instance)  # => true
```

## Thread-Safe Singleton

```ruby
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

# safe برای multi-threading
```

## Singleton با Modules

```ruby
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

class Database
  include Singleton

  def initialize
    @connection = nil
    puts "Database connected"
  end

  def query(sql)
    puts "Executing: #{sql}"
  end
end

db1 = Database.instance
db2 = Database.instance
puts db1.equal?(db2)  # => true
```

## Practical Use Cases

### Configuration Manager

```ruby
class Config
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

Config.instance[:database][:host] = "prod.db.com"
puts Config.instance[:database][:host]  # => prod.db.com
```

### Logger

```ruby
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
    puts "[#{level}] #{message}"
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
```

### Cache Manager

```ruby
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
puts Cache.instance.get(:user).inspect
```

## Anti-patterns

```ruby
# BAD — singleton با global variable
$config = Config.new  # global state — hard to test

# BAD — singleton با class variable
class Config
  @@instance = nil  # shared across inheritance — dangerous
end

# GOOD — singleton با class instance variable
class Config
  @instance = nil  # per-class — safe
end

# BAD — singleton برای testing
# hard to mock — use dependency injection instead
```

## کد این جلسه

`code/main.rb` — دمو singleton pattern.
