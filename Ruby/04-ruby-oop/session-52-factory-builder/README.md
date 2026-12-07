# جلسه ۵۲ — Factory و Builder Patterns

## اهداف یادگیری
- Factory pattern برای object creation
- Builder pattern برای complex objects
- Simple factory vs factory method vs abstract factory
- Fluent interface با builder
- Practical use cases

## Factory Pattern

```ruby
# simple factory
class AnimalFactory
  def self.create(type, name)
    case type
    when :dog then Dog.new(name)
    when :cat then Cat.new(name)
    when :bird then Bird.new(name)
    else raise "Unknown type: #{type}"
    end
  end
end

class Dog
  def initialize(name); @name = name; end
  attr_reader :name
end

class Cat
  def initialize(name); @name = name; end
  attr_reader :name
end

class Bird
  def initialize(name); @name = name; end
  attr_reader :name
end

dog = AnimalFactory.create(:dog, "Buddy")
cat = AnimalFactory.create(:cat, "Whiskers")
puts dog.class  # => Dog
puts cat.class  # => Cat
```

## Factory Method Pattern

```ruby
# factory method — class method که object می‌سازد
class Notification
  def self.create(type, message)
    case type
    when :email then EmailNotification.new(message)
    when :sms then SMSNotification.new(message)
    when :push then PushNotification.new(message)
    end
  end
end

class EmailNotification
  def initialize(message); @message = message; end
  def send; puts "Email: #{@message}"; end
end

class SMSNotification
  def initialize(message); @message = message; end
  def send; puts "SMS: #{@message}"; end
end

class PushNotification
  def initialize(message); @message = message; end
  def send; puts "Push: #{@message}"; end
end

notif = Notification.create(:email, "Hello!")
notif.send  # => Email: Hello!
```

## Builder Pattern

```ruby
# builder برای complex objects
class User
  attr_reader :name, :email, :age, :address, :phone

  def initialize(builder)
    @name = builder.name
    @email = builder.email
    @age = builder.age
    @address = builder.address
    @phone = builder.phone
  end
end

class UserBuilder
  UNSET = Object.new

  def initialize
    @name = nil
    @email = nil
    @age = nil
    @address = nil
    @phone = nil
  end

  %i[name email age address phone].each do |field|
    define_method(field) do |value = UNSET|
      return instance_variable_get("@#{field}") if value.equal?(UNSET)
      instance_variable_set("@#{field}", value)
      self
    end
  end

  def build
    User.new(self)
  end
end

user = UserBuilder.new
  .name("Alice")
  .email("alice@example.com")
  .age(30)
  .address("123 Main St")
  .phone("123-456-7890")
  .build

puts user.name   # => Alice
puts user.email  # => alice@example.com
```

## Fluent Interface

```ruby
# fluent interface — method chaining
class Query
  def initialize
    @conditions = []
    @limit = nil
    @offset = nil
  end

  def where(field, value)
    @conditions << "#{field} = #{value}"
    self
  end

  def where_gt(field, value)
    @conditions << "#{field} > #{value}"
    self
  end

  def order_by(field, direction = :asc)
    @order = "#{field} #{direction}"
    self
  end

  def limit(n)
    @limit = n
    self
  end

  def offset(n)
    @offset = n
    self
  end

  def to_sql
    sql = "SELECT * FROM users"
    sql += " WHERE #{ @conditions.join(' AND ') }" unless @conditions.empty?
    sql += " ORDER BY #{@order}" if @order
    sql += " LIMIT #{@limit}" if @limit
    sql += " OFFSET #{@offset}" if @offset
    sql
  end
end

query = Query.new
  .where(:name, "Alice")
  .where_gt(:age, 25)
  .order_by(:name, :desc)
  .limit(10)
  .offset(5)

puts query.to_sql
# => SELECT * FROM users WHERE name = Alice AND age > 25 ORDER BY name desc LIMIT 10 OFFSET 5
```

## Abstract Factory

```ruby
# abstract factory — family of related objects
class UIFactory
  def create_button; raise NotImplementedError; end
  def create_checkbox; raise NotImplementedError; end
  def create_textfield; raise NotImplementedError; end
end

class WindowsFactory < UIFactory
  def create_button
    WindowsButton.new
  end

  def create_checkbox
    WindowsCheckbox.new
  end

  def create_textfield
    WindowsTextfield.new
  end
end

class MacFactory < UIFactory
  def create_button
    MacButton.new
  end

  def create_checkbox
    MacCheckbox.new
  end

  def create_textfield
    MacTextfield.new
  end
end

class WindowsButton
  def render; puts "Windows button"; end
end

class WindowsCheckbox
  def render; puts "Windows checkbox"; end
end

class WindowsTextfield
  def render; puts "Windows textfield"; end
end

class MacButton
  def render; puts "Mac button"; end
end

class MacCheckbox
  def render; puts "Mac checkbox"; end
end

class MacTextfield
  def render; puts "Mac textfield"; end
end

# use factory
factory = WindowsFactory.new
button = factory.create_button
checkbox = factory.create_checkbox
button.render  # => Windows button
checkbox.render # => Windows checkbox
```

## Practical Patterns

### Configuration Builder

```ruby
class ConfigBuilder
  def initialize
    @config = {}
  end

  def database(host:, port:, name:, user:, password:)
    @config[:database] = {
      host: host, port: port, name: name, user: user, password: password
    }
    self
  end

  def cache(ttl:, max_size:)
    @config[:cache] = {ttl: ttl, max_size: max_size}
    self
  end

  def logging(level:, file:)
    @config[:logging] = {level: level, file: file}
    self
  end

  def build
    @config
  end
end

config = ConfigBuilder.new
  .database(host: "localhost", port: 5432, name: "mydb", user: "admin", password: "secret")
  .cache(ttl: 300, max_size: 1000)
  .logging(level: :info, file: "app.log")
  .build

puts config.inspect
```

### Document Builder

```ruby
class DocumentBuilder
  def initialize
    @title = nil
    @author = nil
    @content = []
  end

  def title(value)
    @title = value
    self
  end

  def author(value)
    @author = value
    self
  end

  def add_paragraph(text)
    @content << {type: :paragraph, text: text}
    self
  end

  def add_heading(text)
    @content << {type: :heading, text: text}
    self
  end

  def add_image(url, caption)
    @content << {type: :image, url: url, caption: caption}
    self
  end

  def build
    {
      title: @title,
      author: @author,
      content: @content
    }
  end
end

doc = DocumentBuilder.new
  .title("My Document")
  .author("John Doe")
  .add_heading("Introduction")
  .add_paragraph("This is the first paragraph.")
  .add_image("image.jpg", "A sample image")
  .add_paragraph("This is the second paragraph.")
  .build

puts doc.inspect
```

## کد این جلسه

`code/main.rb` — دمو factory و builder patterns.
