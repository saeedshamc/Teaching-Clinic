# جلسه ۵۳ — Decorator و Adapter Demo
puts "=== Decorator و Adapter ==="

# decorator pattern
puts "\n--- Decorator Pattern ---"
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
puts "description: #{coffee_with_milk_and_sugar.description}"
puts "cost: #{coffee_with_milk_and_sugar.cost}"

# decorator with modules
puts "\n--- Decorator with Modules ---"
module Loggable
  def log(message)
    puts "  [#{Time.now.strftime('%H:%M:%S')}] #{self.class}: #{message}"
  end
end

class Service
  include Loggable

  def process
    log "Processing..."
    "result"
  end
end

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
    puts "  Fetching #{key} from DB"
    "data_#{key}"
  end
end

repo = Repository.new
puts "  #{repo.fetch(:user)}"
puts "  #{repo.fetch(:user)}"

# adapter pattern
puts "\n--- Adapter Pattern ---"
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

class PlugAdapter
  def initialize(european_plug)
    @plug = european_plug
  end

  def voltage
    @plug.voltage
  end

  def socket_type
    "Type A"
  end
end

socket = USASocket.new
adapter = PlugAdapter.new(EuropeanPlug.new)
puts "socket.voltage: #{socket.voltage}"
puts "adapter.voltage: #{adapter.voltage}"
puts "adapter.socket_type: #{adapter.socket_type}"

# adapter for legacy code
puts "\n--- Adapter for Legacy Code ---"
class LegacyUser
  attr_accessor :firstName, :lastName, :emailAddress

  def initialize(firstName, lastName, emailAddress)
    @firstName = firstName
    @lastName = lastName
    @emailAddress = emailAddress
  end
end

class User
  attr_accessor :name, :email

  def initialize(name, email)
    @name = name
    @email = email
  end
end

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
puts "adapter.name: #{adapter.name}"
puts "adapter.email: #{adapter.email}"
puts "adapter.to_user.name: #{adapter.to_user.name}"

# decorator for logging
puts "\n--- Decorator for Logging ---"
class Service2
  def process(data)
    "Processed: #{data}"
  end
end

class LoggingDecorator
  def initialize(service)
    @service = service
  end

  def process(data)
    puts "  Before: #{data}"
    result = @service.process(data)
    puts "  After: #{result}"
    result
  end
end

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

class TimingDecorator
  def initialize(service)
    @service = service
  end

  def process(data)
    start = Time.now
    result = @service.process(data)
    puts "  Took #{(Time.now - start).round(4)}s"
    result
  end
end

service = Service2.new
service = LoggingDecorator.new(service)
service = CachingDecorator.new(service)
service = TimingDecorator.new(service)

puts "  #{service.process("test")}"
puts "  #{service.process("test")}"

# IO decorator
puts "\n--- IO Decorator ---"
class FileReader
  def initialize(filename)
    @filename = filename
  end

  def read
    File.read(@filename)
  end
end

class UppercaseReader
  def initialize(reader)
    @reader = reader
  end

  def read
    @reader.read.upcase
  end
end

File.write("test.txt", "hello world")
reader = FileReader.new("test.txt")
uppercase_reader = UppercaseReader.new(reader)
puts "  #{uppercase_reader.read}"
File.delete("test.txt")

# API client decorator
puts "\n--- API Client Decorator ---"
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

client = APIClient.new("https://api.example.com")
auth_client = AuthenticatedClient.new(client, "secret_key")
puts "  #{auth_client.get("/users")}"
puts "  #{auth_client.post("/users", {name: "Alice"})}"

puts "\nSESSION53-OK"
