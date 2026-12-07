# پروژهٔ جلسه ۸ — Hash Manager Solution
puts "=== Hash Manager ==="

# Hash manager class
class HashManager
  def initialize
    @data = {}
    @defaults = Hash.new(0)
  end

  def set(key, value)
    @data[key] = value
  end

  def get(key, default = nil)
    @data.fetch(key, default)
  end

  def increment(key, amount = 1)
    @defaults[key] += amount
  end

  def stats
    puts "Total keys: #{@data.size}"
    puts "Defaults: #{@defaults.inspect}"
    puts "Keys: #{@data.keys.inspect}"
  end
end

manager = HashManager.new

# Nested hash for user data
users = {
  alice: {
    name: "Alice",
    age: 30,
    address: { city: "Tehran", zip: "12345" },
    contacts: { email: "alice@example.com", phone: "123" }
  },
  bob: {
    name: "Bob",
    age: 25,
    address: { city: "Isfahan", zip: "54321" },
    contacts: { email: "bob@example.com" }
  }
}

puts "Users:"
users.each do |id, user|
  puts "  #{id}: #{user[:name]} (#{user[:age]})"
  puts "    City: #{user.dig(:address, :city)}"
  puts "    Email: #{user.dig(:contacts, :email)}"
end

# Sort users by age
puts "\nSorted by age:"
users.sort_by { |_, user| user[:age] }.each do |id, user|
  puts "  #{user[:name]}: #{user[:age]}"
end

# Select users from Tehran
puts "\nUsers from Tehran:"
users.select { |_, user| user.dig(:address, :city) == "Tehran" }.each do |id, user|
  puts "  #{user[:name]}"
end

# Hash operations
h1 = { a: 1, b: 2 }
h2 = { b: 3, c: 4 }
puts "\nMerge demo:"
puts "  h1: #{h1.inspect}"
puts "  h2: #{h2.inspect}"
puts "  merged: #{h1.merge(h2).inspect}"

# Manager demo
puts "\nManager demo:"
manager.set(:theme, "dark")
manager.set(:language, "en")
manager.increment(:visits, 5)
manager.increment(:visits, 3)
manager.stats

puts "\nPROJECT-COMPLETE"
