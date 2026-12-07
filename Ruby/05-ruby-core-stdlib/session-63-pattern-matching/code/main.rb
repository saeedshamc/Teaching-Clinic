# جلسه ۶۳ — Pattern matching Demo
puts "=== Pattern matching ==="

# Basic pattern matching
puts "\n--- Basic Pattern Matching ---"
value = 42

case value
in Integer => n
  puts "Integer: #{n}"
in String => s
  puts "String: #{s}"
in nil
  puts "nil"
else
  puts "Other"
end

# Array patterns
puts "\n--- Array Patterns ---"
point = [10, 20]

case point
in [x, y]
  puts "x: #{x}, y: #{y}"
in [x, y, z]
  puts "3D: #{x}, #{y}, #{z}"
in [x, *rest]
  puts "first: #{x}, rest: #{rest.inspect}"
in [*init, last]
  puts "last: #{last}, init: #{init.inspect}"
end

pair = [[1, 2], [3, 4]]
case pair
in [[a, b], [c, d]]
  puts "nested: a=#{a} b=#{b} c=#{c} d=#{d}"
end

# Hash patterns
puts "\n--- Hash Patterns ---"
person = { name: "John", age: 30, city: "Tehran" }

case person
in { name: String => name, age: Integer => age }
  puts "#{name} is #{age} years old"
in { name:, age: }
  puts "#{name} is #{age}"
in { name: "John" }
  puts "Name is John"
in { name: String, **rest }
  puts "Name: #{person[:name]}, rest keys: #{rest.keys.inspect}"
end

case person
in { age: Integer => age } if age > 18
  puts "Adult: #{person[:name]}"
in { age: Integer => age } if age <= 18
  puts "Minor: #{person[:name]}"
end

# Variable binding و guards
puts "\n--- Variable Binding و Guards ---"
result = [1, 2, 3]
case result
in [a, b, c]
  puts "bound: a=#{a} b=#{b} c=#{c}"
end

number = 42
case number
in Integer => n if n > 0
  puts "Positive: #{n}"
in Integer => n if n < 0
  puts "Negative: #{n}"
in 0
  puts "Zero"
end

def adult?(person)
  person[:age] >= 18
end

case person
in { name: String => name, age: Integer => age } if adult?(person)
  puts "adult check: #{name}"
end

# Alternative patterns
puts "\n--- Alternative Patterns ---"
value = "hello"
case value
in String | Symbol => s
  puts "String or Symbol: #{s}"
in Integer | Float => n
  puts "Number: #{n}"
end

status = :active
case status
in :active | :pending | :review
  puts "Active status"
in :inactive | :archived
  puts "Inactive status"
end

# Nested patterns
puts "\n--- Nested Patterns ---"
data = {
  user: {
    name: "John",
    address: {
      city: "Tehran",
      zip: "12345"
    }
  },
  posts: [
    { title: "Post 1", tags: ["ruby", "dev"] },
    { title: "Post 2", tags: ["lua"] }
  ]
}

case data
in { user: { name: String => name, address: { city: String => city } }, posts: [*, { title: String => last_title, ** }] }
  puts "#{name} from #{city}, last post: #{last_title}"
end

case data
in { user: { name: }, posts: [*, { title: }] }
  puts "#{name} has #{data[:posts].size} posts"
end

# Practical use cases
puts "\n--- Practical Use Cases ---"

# JSON/API response
response = {
  status: "success",
  data: {
    users: [
      { id: 1, name: "John", email: "john@example.com" },
      { id: 2, name: "Mary", email: "mary@test.org" }
    ]
  }
}

case response
in { status: "success", data: { users: [*users] } }
  users.each do |user|
    puts "#{user[:name]} (#{user[:email]})"
  end
in { status: "error", error: String => error }
  puts "Error: #{error}"
in { status: }
  puts "Unknown status: #{status}"
end

# Command line args
args = ["--verbose", "--output", "result.txt", "input.txt"]
case args
in ["--help"]
  puts "Usage: program [options] input"
in ["--version"]
  puts "Version 1.0"
in [*options, input]
  verbose = options.include?("--verbose")
  output = options[options.index("--output") + 1] if options.include?("--output")
  puts "Processing #{input}#{output ? " to #{output}" : ""}#{verbose ? " (verbose)" : ""}"
end

# Config validation
def validate_config(config)
  case config
  in { host: String => host, port: Integer => port } if port > 0 && port < 65536
    { valid: true, host: host, port: port }
  in { host: String, port: Integer }
    { valid: false, error: "Invalid port: #{config[:port]}" }
  in { host: }
    { valid: false, error: "Missing host" }
  else
    { valid: false, error: "Invalid config format" }
  end
end

puts "config1: #{validate_config({ host: "localhost", port: 3000 }).inspect}"
puts "config2: #{validate_config({ host: "localhost", port: 99999 }).inspect}"
puts "config3: #{validate_config({ port: 3000 }).inspect}"

puts "\nSESSION63-OK"
