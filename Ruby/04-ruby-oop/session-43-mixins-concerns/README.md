# جلسه ۴۳ — Mixins و concerns

## اهداف یادگیری
- Mixin pattern چیست
- Concern pattern (Rails-style)
- Composition over inheritance
- Module dependencies و hooks
- Practical use cases برای mixins
- When to use mixins vs inheritance

## Mixin Pattern

```ruby
# mixin — reusable functionality بدون inheritance
module Enumerable
  def each
    raise NotImplementedError
  end

  def map
    result = []
    each { |item| result << yield(item) }
    result
  end

  def select
    result = []
    each { |item| result << item if yield(item) }
    result
  end
end

class MyCollection
  include Enumerable

  def initialize(items)
    @items = items
  end

  def each(&block)
    @items.each(&block)
  end
end

collection = MyCollection.new([1, 2, 3, 4, 5])
puts collection.map { |x| x * 2 }.inspect  # => [2, 4, 6, 8, 10]
puts collection.select(&:even?).inspect    # => [2, 4]
```

## Concern Pattern

```ruby
# concern — module با dependencies و hooks
module Taggable
  extend ActiveSupport::Concern

  included do
    has_many :tags
    validates :name, presence: true
  end

  class_methods do
    def tagged_with(tag)
      joins(:tags).where(tags: {name: tag})
    end
  end

  def tag_list
    tags.map(&:name).join(", ")
  end

  def add_tag(tag)
    tags << Tag.find_or_create_by(name: tag)
  end
end

module Commentable
  extend ActiveSupport::Concern

  included do
    has_many :comments, dependent: :destroy
  end

  def comment_count
    comments.count
  end
end

class Post
  include Taggable
  include Commentable
end
```

## Composition over Inheritance

```ruby
# inheritance — rigid hierarchy
class Animal
  def speak; end
  def walk; end
  def swim; end  # همه animals شنا می‌کنند؟
end

class Dog < Animal; end
class Fish < Animal; end  # Dog هم swim دارد!

# composition/mixin — flexible
module Walkable
  def walk; puts "Walking"; end
end

module Swimmable
  def swim; puts "Swimming"; end
end

module Flyable
  def fly; puts "Flying"; end
end

class Dog
  include Walkable
  include Swimmable
end

class Fish
  include Swimmable
end

class Bird
  include Walkable
  include Flyable
end

# Dog: walk + swim
# Fish: swim only
# Bird: walk + fly
```

## Module Dependencies

```ruby
module Authenticated
  def authenticate
    @authenticated = true
  end

  def authenticated?
    @authenticated
  end
end

module Authorized
  include Authenticated  # dependency

  def authorize(role)
    raise "Not authenticated" unless authenticated?
    puts "Authorized as #{role}"
  end
end

class Admin
  include Authorized
end

admin = Admin.new
admin.authenticate
admin.authorize(:admin)
```

## Practical Mixins

### Loggable

```ruby
module Loggable
  def log(message)
    puts "[#{Time.now}] #{self.class}: #{message}"
  end

  def log_error(message)
    puts "[ERROR] #{self.class}: #{message}"
  end
end

class Service
  include Loggable

  def process
    log "Processing..."
    log_error "Something failed"
  end
end
```

### Timestampable

```ruby
module Timestampable
  def created_at
    @created_at ||= Time.now
  end

  def updated_at
    @updated_at = Time.now
  end

  def touch
    @updated_at = Time.now
  end
end

class Record
  include Timestampable
end
```

### Identifiable

```ruby
module Identifiable
  @@counter = 0

  def id
    @id ||= "#{self.class.name}_#{@@counter += 1}"
  end
end

class User
  include Identifiable
end

class Product
  include Identifiable
end

puts User.new.id    # => User_1
puts Product.new.id # => Product_2
```

## When to Use Mixins

```ruby
# GOOD — shared behavior across unrelated classes
module Loggable
  def log(msg); end
end

class User
  include Loggable
end

class Order
  include Loggable
end

# BAD — mixin فقط برای یک class
module UserSpecific
  def user_method; end
end

class User
  include UserSpecific  # فقط برای User — از inheritance استفاده کن
end

# BAD — mixin با complex dependencies
module Complex
  include Module1
  include Module2
  include Module3  # hard to understand
end
```

## Anti-patterns

```ruby
# BAD — mixin with side effects
module Dangerous
  def self.included(base)
    base.class_eval do
      # modifies base class — surprising!
    end
  end
end

# BAD — mixin that depends on other mixins
module Dependent
  def method
    other_mixin_method  # fails if other_mixin not included
  end
end

# GOOD — explicit dependency
module Dependent
  include RequiredMixin

  def method
    required_mixin_method
  end
end
```

## کد این جلسه

`code/main.rb` — دمو mixins و concerns.
