# جلسه ۸ — Hashes

## اهداف یادگیری
- ساخت و دسترسی به Hash
- Hash methods (each, map, select)
- Hash manipulation
- Default values و compare_by_identity
- Nested hashes
- Hash vs Struct vs OpenStruct

## ساخت Hash

```ruby
# literal
hash = { "name" => "Alice", "age" => 30 }
hash2 = { name: "Alice", age: 30 }  # symbol keys
hash3 = { "name": "Alice" }         # string keys (JSON style)

# Hash.new
Hash.new                    # => {}
Hash.new(0)                 # default value 0
Hash.new { |h, k| h[k] = [] }  # default block

# from array
Hash[[["a", 1], ["b", 2]]]  # => {"a"=>1, "b"=>2}

# Hash[]
Hash["a", 1, "b", 2]        # => {"a"=>1, "b"=>2}
```

## دسترسی و Manipulation

```ruby
hash = { name: "Alice", age: 30, city: "Tehran" }

# access
hash[:name]        # => "Alice"
hash["name"]        # => nil
hash.fetch(:name)   # => "Alice" (raises if missing)
hash.fetch(:x, "default")  # => "default"
hash.dig(:address, :city)  # nested access

# modify
hash[:name] = "Bob"
hash[:email] = "bob@example.com"
hash.store(:phone, "123")
hash.delete(:age)
hash.delete(:missing) { "not found" }
hash.clear
```

## Iteration

```ruby
hash = { name: "Alice", age: 30, city: "Tehran" }

# each
hash.each { |k, v| puts "#{k}: #{v}" }
hash.each_key { |k| puts k }
hash.each_value { |v| puts v }

# map
hash.map { |k, v| "#{k}=#{v}" }  # => ["name=Alice", "age=30", ...]
hash.keys   # => [:name, :age, :city]
hash.values # => ["Alice", 30, "Tehran"]

# select/reject
hash.select { |k, v| v.is_a?(Integer) }  # => {age: 30}
hash.reject { |k, v| k == :city }        # => {name: "Alice", age: 30}

# find
hash.find { |k, v| v == "Tehran" }  # => [:city, "Tehran"]
```

## Hash Operations

```ruby
h1 = { a: 1, b: 2 }
h2 = { b: 3, c: 4 }

h1.merge(h2)        # => {a: 1, b: 3, c: 4} (h2 wins)
h1.merge!(h2)       # modifies h1
h1.update(h2)       # same as merge!
h1.reverse_merge(h2) # => {a: 1, b: 2, c: 4} (h1 wins)

# intersection/union
h1.keys & h2.keys   # common keys
h1.keys | h2.keys   # all keys

# invert
{ a: 1, b: 2 }.invert  # => {1=>:a, 2=>:b}

# to_a / to_h
hash.to_a   # => [[:name, "Alice"], [:age, 30], ...]
[["a", 1]].to_h  # => {"a"=>1}
```

## Default Values

```ruby
# default value
hash = Hash.new(0)
hash[:count] += 1  # => 1
hash[:missing]     # => 0

# default block
hash = Hash.new { |h, k| h[k] = [] }
hash[:items] << "first"
hash[:items] << "second"
# hash => {items: ["first", "second"]}

# fetch with block
hash = { name: "Alice" }
hash.fetch(:age) { "unknown" }  # => "unknown"
hash.fetch(:age, 0)             # => 0
```

## compare_by_identity

```ruby
# normal hash uses eql? and hash
# compare_by_identity uses equal? (object identity)

hash = {}.compare_by_identity
key1 = "name"
key2 = "name".dup

hash[key1] = "Alice"
hash[key2] = "Bob"
puts hash.size  # => 2 (different objects!)

# normal hash
hash2 = {}
hash2[key1] = "Alice"
hash2[key2] = "Bob"
puts hash2.size  # => 1 (same value!)
```

## Nested Hashes

```ruby
user = {
  name: "Alice",
  address: {
    city: "Tehran",
    zip: "12345"
  },
  contacts: {
    email: "alice@example.com",
    phone: "123"
  }
}

user[:address][:city]      # => "Tehran"
user.dig(:address, :city)  # => "Tehran"
user[:address][:zip] = "54321"

# deep merge
require 'deep_merge'  # or implement manually
```

## Hash vs Struct vs OpenStruct

```ruby
# Hash — flexible, no structure
user = { name: "Alice", age: 30 }
user[:name]

# Struct — fixed structure, faster
User = Struct.new(:name, :age)
user = User.new("Alice", 30)
user.name
user[:name]  # also works

# OpenStruct — flexible, method access
require 'ostruct'
user = OpenStruct.new(name: "Alice", age: 30)
user.name
user.age
```

## Hash Sorting

```ruby
hash = { b: 2, a: 1, c: 3 }

hash.sort           # => [[:a, 1], [:b, 2], [:c, 3]]
hash.sort_by { |k, v| v }  # sort by value
hash.sort_by { |k, v| -v } # sort by value descending

# to preserve as hash
hash.sort.to_h      # => {a: 1, b: 2, c: 3}
```

## کد این جلسه

`code/main.rb` — دمو hashes.
