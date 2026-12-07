# جلسه ۵۳ — Decorator و Adapter Patterns

## اهداف یادگیری
- Decorator pattern برای adding behavior
- Adapter pattern برای interface conversion
- Composition over inheritance
- Practical use cases برای هر کدام
- When to use decorator vs adapter vs inheritance

## Decorator Pattern

```ruby
# decorator — wrap object برای adding behavior
class Coffee
  def cost
    5
  end

  def description
    "Coffee"
  end
end

class MilkDecorator
  def initialize(coffee)
    @coffee = coffee
  end

  def cost
    @coffee.cost + 1
  end

  def description
    "#{@coffee.description} with Milk"
  end
end

class SugarDecorator
  def initialize(coffee)
    @coffee = coffee
  end

  def cost
    @coffee.cost + 0.5
  end

  def description
    "#{@coffee.description} with Sugar"
  end
end

coffee = Coffee.new
coffee_with_milk = MilkDecorator.new(coffee)
coffee_with_milk_and_sugar = SugarDecorator.new(coffee_with_milk)

puts coffee_with_milk_and_sugar.description  # => Coffee with Milk with Sugar
puts coffee_with_milk_and_sugar.cost        # => 6.5
```

## Decorator با Modules

```ruby
module Loggable
  def log(message)
    puts "[#{Time.now}] #{self.class}: #{message}"
  end
end

module Timestampable
  def created_at
    @created_at ||= Time.now
  end
end

class Service
  include Loggable
  include Timestampable

  def process
    log "Processing..."
    "result"
  end
end

# decorator با module
module Cached
  def fetch(key)
    @cache ||= {}
    return @cache[key] if @cache.key?(key)
    @cache[key] = super
  end
end

class Repository
  prepend Cached

  def fetch(key)
    puts "Fetching #{key} from DB"
    "data_#{key}"
  end
end

repo = Repository.new
puts repo.fetch(:user)  # => Fetching user from DB
puts repo.fetch(:user)  # => data_user (cached)
```

## Adapter Pattern

```ruby
# adapter — convert interface برای compatibility
class EuropeanPlug
  def voltage
    230
  end

  def plug_type
    "Type C"
  end
end

class USASocket
  def voltage
    120
  end

  def socket_type
    "Type A"
  end
end

# adapter برای compatibility
class PlugAdapter
  def initialize(european_plug)
    @plug = european_plug
  end

  def voltage
    @plug.voltage
  end

  def socket_type
    "Type A"  # converted
  end
end

# use adapter
socket = USASocket.new
adapter = PlugAdapter.new(EuropeanPlug.new)

puts socket.voltage      # => 120
puts adapter.voltage     # => 230
puts adapter.socket_type # => Type A
```

## Adapter برای Legacy Code

```ruby
# legacy code
class LegacyUser
  attr_accessor :firstName, :lastName, :emailAddress

  def initialize(firstName, lastName, emailAddress)
    @firstName = firstName
    @lastName = lastName
    @emailAddress = emailAddress
  end
end

# new interface
class User
  attr_accessor :name, :email

  def initialize(name, email)
    @name = name
    @email = email
  end
end

# adapter
class UserAdapter
  def initialize(legacy_user)
    @legacy = legacy_user
  end

  def name
    "#{@legacy.firstName} #{@legacy.lastName}"
  end

  def email
    @legacy.emailAddress
  end

  def to_user
    User.new(name, email)
  end
end

legacy = LegacyUser.new("John", "Doe", "john@example.com")
adapter = UserAdapter.new(legacy)
puts adapter.name   # => John Doe
puts adapter.email  # => john@example.com
puts adapter.to_user.name  # => John Doe
```

## Decorator برای Logging

```ruby
class Service
  def process(data)
    "Processed: #{data}"
  end
end

# decorator برای logging
class LoggingDecorator
  def initialize(service)
    @service = service
  end

  def process(data)
    puts "Before: #{data}"
    result = @service.process(data)
    puts "After: #{result}"
    result
  end
end

# decorator برای caching
class CachingDecorator
  def initialize(service)
    @service = service
    @cache = {}
  end

  def process(data)
    return @cache[data] if @cache.key?(data)
    result = @service.process(data)
    @cache[data] = result
    result
  end
end

# decorator برای timing
class TimingDecorator
  def initialize(service)
    @service = service
  end

  def process(data)
    start = Time.now
    result = @service.process(data)
    puts "Took #{Time.now - start}s"
    result
  end
end

# compose decorators
service = Service.new
service = LoggingDecorator.new(service)
service = CachingDecorator.new(service)
service = TimingDecorator.new(service)

puts service.process("test")
puts service.process("test")  # cached
```

## Practical Patterns

### IO Decorator

```ruby
class FileReader
  def initialize(filename)
    @filename = filename
  end

  def read
    File.read(@filename)
  end
end

# decorator برای compression
class CompressedReader
  def initialize(reader)
    @reader = reader
  end

  def read
    # decompress logic
    @reader.read
  end
end

# decorator برای encryption
class EncryptedReader
  def initialize(reader)
    @reader = reader
  end

  def read
    # decrypt logic
    @reader.read
  end
end
```

### API Client Decorator

```ruby
class APIClient
  def initialize(base_url)
    @base_url = base_url
  end

  def get(endpoint)
    "GET #{@base_url}#{endpoint}"
  end

  def post(endpoint, data)
    "POST #{@base_url}#{endpoint} with #{data}"
  end
end

# decorator برای authentication
class AuthenticatedClient
  def initialize(client, api_key)
    @client = client
    @api_key = api_key
  end

  def get(endpoint)
    "#{@client.get(endpoint)} with auth #{@api_key}"
  end

  def post(endpoint, data)
    "#{@client.post(endpoint, data)} with auth #{@api_key}"
  end
end

# decorator برای rate limiting
class RateLimitedClient
  def initialize(client, requests_per_second)
    @client = client
    @rps = requests_per_second
    @last_request = Time.now
  end

  def get(endpoint)
    throttle
    @client.get(endpoint)
  end

  def post(endpoint, data)
    throttle
    @client.post(endpoint, data)
  end

  private

  def throttle
    sleep_time = 1.0 / @rps
    elapsed = Time.now - @last_request
    sleep(sleep_time - elapsed) if elapsed < sleep_time
    @last_request = Time.now
  end
end
```

## When to Use

```ruby
# Decorator — وقتی می‌خواهی behavior اضافه کنی بدون تغییر class
class Coffee; end
class MilkDecorator; end

# Adapter — وقتی interface ناسازگار است
class LegacyUser; end
class UserAdapter; end

# Inheritance — وقتی "is-a" relationship است
class Dog < Animal; end

# Composition — وقتی "has-a" relationship است
class Car
  def initialize(engine)
    @engine = engine
  end
end
```

## کد این جلسه

`code/main.rb` — دمو decorator و adapter patterns.
