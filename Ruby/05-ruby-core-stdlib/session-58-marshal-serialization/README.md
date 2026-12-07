# جلسه ۵۸ — Marshal و serialization

## اهداف یادگیری
- Marshal برای serialize/deserialize Ruby objects
- Marshal limitations و security risks
- Custom marshal_dump/marshal_load
- Alternatives: JSON، YAML
- Practical use cases
- Caching و persistence

## Marshal Basics

```ruby
# Marshal.dump — serialize object to string
data = { name: "John", age: 30, city: "Tehran" }
serialized = Marshal.dump(data)
puts serialized  # => binary string

# Marshal.load — deserialize string back to object
restored = Marshal.load(serialized)
puts restored[:name]  # => "John"
puts restored[:age]   # => 30

# serialize to file
File.open("data.marshal", "wb") do |f|
  Marshal.dump(data, f)
end

# deserialize from file
data = File.open("data.marshal", "rb") do |f|
  Marshal.load(f)
end
```

## What Can Be Marshaled

```ruby
# Can marshal:
- Numbers (Integer, Float)
- Strings
- Arrays
- Hashes
- Symbols
- true, false, nil
- Simple objects (with marshal_dump)
- Structs
- Time (with require 'time')
- Date/DateTime (with require 'date')

# Cannot marshal:
- Procs/Lambdas
- IO objects
- Methods
- Threads
- Mutexes
- Singleton objects
- Objects with singleton methods (unless marshal_dump defined)
```

## Custom marshal_dump و marshal_load

```ruby
class Person
  attr_reader :name, :age, :email

  def initialize(name, age, email)
    @name = name
    @age = age
    @email = email
  end

  # Custom serialization — control what gets saved
  def marshal_dump
    [@name, @age]  # exclude email for privacy
  end

  # Custom deserialization — restore from saved data
  def marshal_load(data)
    @name, @age = data
    @email = "unknown@example.com"  # default value
  end
end

person = Person.new("John", 30, "john@example.com")
serialized = Marshal.dump(person)
restored = Marshal.load(serialized)

puts restored.name   # => "John"
puts restored.age    # => 30
puts restored.email  # => "unknown@example.com" (default)
```

## Marshal Security Risks

```ruby
# DANGER: Marshal.load can execute arbitrary code!
# Never load untrusted data with Marshal.load

# Safe alternatives:
# 1. JSON (for simple data)
require 'json'
data = { name: "John", age: 30 }
json = JSON.generate(data)
restored = JSON.parse(json)

# 2. YAML (for config, with safe_load)
require 'yaml'
data = { name: "John", age: 30 }
yaml = YAML.dump(data)
restored = YAML.safe_load(yaml, permitted_classes: [Symbol])

# 3. Custom serialization for complex objects
# 4. Database for persistence
```

## Practical Use Cases

### Caching

```ruby
class Cache
  def initialize
    @store = {}
  end

  def get(key)
    data = @store[key]
    return nil unless data

    Marshal.load(data)
  end

  def set(key, value)
    @store[key] = Marshal.dump(value)
  end

  def delete(key)
    @store.delete(key)
  end

  def clear
    @store.clear
  end
end

cache = Cache.new
cache.set("user:123", { name: "John", age: 30 })
puts cache.get("user:123")[:name]  # => "John"
```

### Session Storage

```ruby
class SessionStore
  def initialize(file_path)
    @file_path = file_path
    @sessions = load_sessions
  end

  def load_sessions
    return {} unless File.exist?(@file_path)

    File.open(@file_path, "rb") do |f|
      Marshal.load(f) || {}
    end
  rescue
    {}
  end

  def save_sessions
    File.open(@file_path, "wb") do |f|
      Marshal.dump(@sessions, f)
    end
  end

  def create_session(user_id)
    session_id = SecureRandom.hex(16)
    @sessions[session_id] = {
      user_id: user_id,
      created_at: Time.now,
      data: {}
    }
    save_sessions
    session_id
  end

  def get_session(session_id)
    @sessions[session_id]
  end

  def update_session(session_id, data)
    session = @sessions[session_id]
    return unless session

    session[:data].merge!(data)
    save_sessions
  end
end
```

## Alternatives to Marshal

### JSON (for simple data)

```ruby
require 'json'

data = { name: "John", age: 30, tags: ["ruby", "dev"] }
json = JSON.generate(data)
puts json  # => {"name":"John","age":30,"tags":["ruby","dev"]}

restored = JSON.parse(json)
puts restored["name"]  # => "John"
```

### YAML (for config)

```ruby
require 'yaml'

data = { name: "John", age: 30, active: true }
yaml = YAML.dump(data)
puts yaml
# => ---
#    name: John
#    age: 30
#    active: true

restored = YAML.safe_load(yaml, permitted_classes: [Symbol])
puts restored[:name]  # => "John"
```

## کد این جلسه

`code/main.rb` — دمو Marshal و serialization.
