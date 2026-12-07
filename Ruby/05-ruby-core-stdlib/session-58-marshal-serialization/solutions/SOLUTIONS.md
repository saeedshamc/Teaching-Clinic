# پاسخ تمرین‌های جلسه ۵۸

## آسان
```ruby
data = { name: "John", age: 30 }
serialized = Marshal.dump(data)
restored = Marshal.load(serialized)
```

### ۲. File persistence
```ruby
File.open("data.marshal", "wb") { |f| Marshal.dump(data, f) }
data = File.open("data.marshal", "rb") { |f| Marshal.load(f) }
```

## متوسط
```ruby
def marshal_dump
  [@name, @age]  # exclude sensitive data
end

def marshal_load(data)
  @name, @age = data
end
```

### ۴. Limitations
```ruby
Marshal.dump(-> {})  # TypeError: can't dump Proc
Marshal.dump(STDOUT)  # TypeError: can't dump IO
```

## سخت
```ruby
class Cache
  def get(key)
    Marshal.load(@store[key]) if @store[key]
  end

  def set(key, value)
    @store[key] = Marshal.dump(value)
  end
end
```

### ۶. Session store
```ruby
class SessionStore
  def initialize(file)
    @file = file
    @sessions = load
  end

  def save
    File.open(@file, "wb") { |f| Marshal.dump(@sessions, f) }
  end
end
```
