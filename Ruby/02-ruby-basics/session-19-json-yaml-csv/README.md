# جلسه ۱۹ — JSON، YAML و CSV

## اهداف یادگیری
- JSON parsing و generation
- YAML parsing و generation
- CSV reading و writing
- Serialization patterns
- Error handling برای data formats

## JSON

```ruby
require 'json'

# parse JSON string
data = '{"name": "Alice", "age": 30}'
parsed = JSON.parse(data)
# => {"name"=>"Alice", "age"=>30}

# parse with symbols
parsed = JSON.parse(data, symbolize_names: true)
# => {name: "Alice", age: 30}

# generate JSON
hash = { name: "Alice", age: 30 }
json = JSON.generate(hash)
# => '{"name":"Alice","age":30}'

# or use to_json
json = hash.to_json

# pretty print
json = JSON.pretty_generate(hash)
# => {
#   "name": "Alice",
#   "age": 30
# }

# read/write JSON file
File.write("data.json", JSON.generate(hash))
parsed = JSON.parse(File.read("data.json"))

# parse array
json_array = '[1, 2, 3, {"a": 4}]'
parsed_array = JSON.parse(json_array)
# => [1, 2, 3, {"a"=>4}]
```

## YAML

```ruby
require 'yaml'

# parse YAML string
yaml = <<~YAML
  name: Alice
  age: 30
  city: Tehran
YAML

parsed = YAML.load(yaml)
# => {"name"=>"Alice", "age"=>30, "city"=>"Tehran"}

# safe load (recommended)
parsed = YAML.safe_load(yaml, permitted_classes: [Symbol], aliases: true)

# generate YAML
hash = { name: "Alice", age: 30 }
yaml = YAML.dump(hash)
# => ---
# name: Alice
# age: 30

# or use to_yaml
hash.to_yaml

# read/write YAML file
File.write("data.yml", YAML.dump(hash))
parsed = YAML.load_file("data.yml")

# YAML aliases
# dangerous: YAML.load with untrusted input can execute code
# always use safe_load for untrusted data
```

## CSV

```ruby
require 'csv'

# read CSV
csv_string = "name,age,city\nAlice,30,Tehran\nBob,25,Isfahan"
parsed = CSV.parse(csv_string)
# => [["name", "age", "city"], ["Alice", "30", "Tehran"], ["Bob", "25", "Isfahan"]]

# parse with headers
parsed = CSV.parse(csv_string, headers: true)
parsed.each do |row|
  puts "#{row['name']}, #{row['age']}, #{row['city']}"
end

# write CSV
CSV.open("data.csv", "w") do |csv|
  csv << ["name", "age", "city"]
  csv << ["Alice", 30, "Tehran"]
  csv << ["Bob", 25, "Isfahan"]
end

# generate CSV string
csv_string = CSV.generate do |csv|
  csv << ["name", "age", "city"]
  csv << ["Alice", 30, "Tehran"]
end

# read CSV file
CSV.foreach("data.csv", headers: true) do |row|
  puts "#{row['name']}: #{row['age']}"
end
```

## Serialization Patterns

### JSON with Symbols

```ruby
# JSON doesn't support symbols — convert to strings
hash = { name: "Alice", age: 30 }
json = JSON.generate(hash)
# => '{"name":"Alice","age":30}'

# parse back with symbols
parsed = JSON.parse(json, symbolize_names: true)
# => {name: "Alice", age: 30}
```

### YAML with Symbols

```ruby
# YAML supports symbols
hash = { name: :alice, age: 30 }
yaml = YAML.dump(hash)
# => ---
# name: :alice
# age: 30

parsed = YAML.safe_load(yaml, permitted_classes: [Symbol])
# => {name: :alice, age: 30}
```

### CSV with Types

```ruby
# CSV is all strings — convert types manually
csv_data = CSV.parse("name,age,active\nAlice,30,true\nBob,25,false")
csv_data.each do |row|
  name = row[0]
  age = row[1].to_i
  active = row[2] == "true"
  puts "#{name}: #{age} (#{active ? 'active' : 'inactive'})"
end
```

## Error Handling

```ruby
# JSON errors
begin
  JSON.parse("invalid json")
rescue JSON::ParserError => e
  puts "JSON error: #{e.message}"
end

# YAML errors
begin
  YAML.load("invalid: yaml: [")
rescue Psych::SyntaxError => e
  puts "YAML error: #{e.message}"
end

# CSV errors
begin
  CSV.parse("unclosed,quote")
rescue CSV::MalformedCSVError => e
  puts "CSV error: #{e.message}"
end
```

## Practical Use Cases

```ruby
# config file
require 'yaml'
config = YAML.load_file("config.yml")
puts "Database: #{config['database']['host']}"

# API response
require 'json'
response = Net::HTTP.get(URI("https://api.example.com/data"))
data = JSON.parse(response)
puts "User: #{data['name']}"

# CSV export
require 'csv'
CSV.open("users.csv", "w") do |csv|
  csv << ["name", "email", "age"]
  users.each do |user|
    csv << [user.name, user.email, user.age]
  end
end
```

## Performance Tips

```ruby
# use CSV.foreach for large files (streaming)
# use JSON.parse for small data
# use YAML.safe_load for untrusted data

# good — streaming CSV
CSV.foreach("large.csv", headers: true) do |row|
  process(row)
end

# bad — loads entire file
CSV.parse(File.read("large.csv"))
```

## کد این جلسه

`code/main.rb` — دمو JSON/YAML/CSV.
