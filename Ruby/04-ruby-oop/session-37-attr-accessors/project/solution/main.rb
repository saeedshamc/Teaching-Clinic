# پروژهٔ جلسه ۳۷ — User Profile Solution
puts "=== User Profile ==="

class Address
  attr_reader :street, :city, :zip

  def initialize(street, city, zip)
    @street = street
    @city = city
    @zip = zip
  end

  def to_s
    "#{@street}, #{@city} #{@zip}"
  end

  def ==(other)
    other.is_a?(Address) && @street == other.street && @city == other.city && @zip == other.zip
  end
end

class User
  attr_reader :id, :created_at
  attr_accessor :name, :email, :age, :address

  @@user_count = 0

  def initialize(name, email, age)
    @id = "U#{@@user_count + 1}"
    @name = name
    @email = email
    @age = age
    @address = nil
    @created_at = Time.now
    @@user_count += 1
  end

  def email=(value)
    raise "Invalid email" unless value.include?("@")
    @email = value
  end

  def age=(value)
    raise "Age must be positive" if value < 0
    @age = value
  end

  def update_address(street, city, zip)
    @address = Address.new(street, city, zip)
  end

  def profile
    puts "  ID: #{@id}"
    puts "  Name: #{@name}"
    puts "  Email: #{@email}"
    puts "  Age: #{@age}"
    puts "  Address: #{@address}" if @address
    puts "  Created: #{@created_at.strftime('%Y-%m-%d')}"
  end

  def self.user_count
    @@user_count
  end
end

# Create users
user1 = User.new("Alice", "alice@example.com", 30)
user1.update_address("123 Main St", "Tehran", "12345")

user2 = User.new("Bob", "bob@example.com", 25)
user2.update_address("456 Oak Ave", "Isfahan", "67890")

# Display profiles
puts "User profiles:"
user1.profile
puts ""
user2.profile

# Test validation
puts "\nValidation tests:"
begin
  user1.email = "invalid"
rescue RuntimeError => e
  puts "  Email error: #{e.message}"
end

begin
  user1.age = -5
rescue RuntimeError => e
  puts "  Age error: #{e.message}"
end

# Address equality
puts "\nAddress equality:"
addr1 = Address.new("123 Main St", "Tehran", "12345")
addr2 = Address.new("123 Main St", "Tehran", "12345")
addr3 = Address.new("456 Oak Ave", "Isfahan", "67890")
puts "  addr1 == addr2: #{addr1 == addr2}"
puts "  addr1 == addr3: #{addr1 == addr3}"

puts "\nTotal users: #{User.user_count}"

puts "\nPROJECT-COMPLETE"
