# پروژهٔ جلسه ۴۷ — Dynamic Form Builder Solution
puts "=== Dynamic Form Builder ==="

# Form field definition
class FormField
  attr_accessor :name, :type, :required, :validations

  def initialize(name, type, options = {})
    @name = name
    @type = type
    @required = options[:required] || false
    @validations = options[:validations] || []
    @value = nil
  end

  def value=(val)
    @value = val
    validate!
  end

  def value
    @value
  end

  def validate!
    raise "#{name} is required" if @required && @value.nil?
    @validations.each do |validation|
      validation.call(@value) if @value
    end
  end
end

# Dynamic form class
class Form
  def initialize(name)
    @name = name
    @fields = {}
    @actions = {}
  end

  def field(name, type, **options)
    @fields[name] = FormField.new(name, type, options)
    define_singleton_method(name) { @fields[name].value }
    define_singleton_method("#{name}=") { |val| @fields[name].value = val }
    define_singleton_method("validate_#{name}") { @fields[name].validate! }
    self
  end

  def action(name, &block)
    @actions[name] = block
    define_singleton_method("action_#{name}") { |*args| @actions[name].call(*args) }
    self
  end

  def submit
    @fields.each_value(&:validate!)
    puts "  Form #{@name} submitted!"
    @actions.each do |name, action|
      action.call(self)
    end
  end

  def to_h
    @fields.transform_values(&:value)
  end
end

# Build forms
puts "Creating forms:"

# User registration form
user_form = Form.new("UserRegistration")
user_form.field :name, :string, required: true, validations: [
  ->(v) { raise "Name too short" if v.length < 2 }
]
user_form.field :email, :string, required: true, validations: [
  ->(v) { raise "Invalid email" unless v.include?("@") }
]
user_form.field :age, :integer, validations: [
  ->(v) { raise "Age must be positive" if v <= 0 }
]

user_form.action :save do |form|
  puts "  Saving user: #{form.to_h.inspect}"
end

user_form.action :send_welcome do |form|
  puts "  Sending welcome email to #{form.email}"
end

# Product form
product_form = Form.new("Product")
product_form.field :title, :string, required: true
product_form.field :price, :float, required: true, validations: [
  ->(v) { raise "Price must be positive" if v <= 0 }
]
product_form.field :description, :text

product_form.action :save do |form|
  puts "  Saving product: #{form.to_h.inspect}"
end

# Fill and submit forms
puts "\nUser form:"
user_form.name = "Alice"
user_form.email = "alice@example.com"
user_form.age = 30
user_form.submit

puts "\nProduct form:"
product_form.title = "Ruby Book"
product_form.price = 29.99
product_form.description = "Learn Ruby programming"
product_form.submit

# Validation errors
puts "\nValidation test:"
begin
  user_form.name = "A"  # too short
  user_form.validate_name
rescue RuntimeError => e
  puts "  Error: #{e.message}"
end

begin
  user_form.email = "invalid"
  user_form.validate_email
rescue RuntimeError => e
  puts "  Error: #{e.message}"
end

puts "\nPROJECT-COMPLETE"
