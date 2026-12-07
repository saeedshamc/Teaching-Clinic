# جلسه ۴۳ — Mixins و concerns Demo
puts "=== Mixins و concerns ==="

# mixin pattern
puts "\n--- Mixin Pattern ---"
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
puts "map: #{collection.map { |x| x * 2 }.inspect}"
puts "select: #{collection.select(&:even?).inspect}"

# concern pattern
puts "\n--- Concern Pattern ---"
module Taggable
  def tag_list
    @tags ? @tags.join(", ") : "No tags"
  end

  def add_tag(tag)
    @tags ||= []
    @tags << tag unless @tags.include?(tag)
  end

  def tagged_with?(tag)
    @tags&.include?(tag)
  end
end

module Commentable
  def comment_count
    @comments ? @comments.size : 0
  end

  def add_comment(text)
    @comments ||= []
    @comments << text
  end
end

class Post
  include Taggable
  include Commentable

  attr_accessor :title, :content

  def initialize(title, content)
    @title = title
    @content = content
  end
end

post = Post.new("Ruby Tips", "Content here")
post.add_tag("ruby")
post.add_tag("programming")
post.add_tag("ruby")  # duplicate
post.add_comment("Great post!")
post.add_comment("Thanks for sharing")

puts "title: #{post.title}"
puts "tags: #{post.tag_list}"
puts "tagged with ruby? #{post.tagged_with?("ruby")}"
puts "tagged with python? #{post.tagged_with?("python")}"
puts "comments: #{post.comment_count}"

# composition over inheritance
puts "\n--- Composition over Inheritance ---"
module Walkable
  def walk; puts "  Walking"; end
end

module Swimmable
  def swim; puts "  Swimming"; end
end

module Flyable
  def fly; puts "  Flying"; end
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

puts "Dog:"
Dog.new.walk
Dog.new.swim

puts "Fish:"
Fish.new.swim

puts "Bird:"
Bird.new.walk
Bird.new.fly

# module dependencies
puts "\n--- Module Dependencies ---"
module Authenticated
  def authenticate
    @authenticated = true
    puts "  Authenticated"
  end

  def authenticated?
    @authenticated
  end
end

module Authorized
  include Authenticated

  def authorize(role)
    raise "Not authenticated" unless authenticated?
    puts "  Authorized as #{role}"
  end
end

class Admin
  include Authorized
end

admin = Admin.new
admin.authenticate
admin.authorize(:admin)

begin
  Admin.new.authorize(:admin)
rescue RuntimeError => e
  puts "  Error: #{e.message}"
end

# practical mixins
puts "\n--- Practical Mixins ---"
module Loggable
  def log(message)
    puts "  [#{Time.now.strftime('%H:%M:%S')}] #{self.class}: #{message}"
  end
end

module Timestampable
  def created_at
    @created_at ||= Time.now
  end

  def touch
    @updated_at = Time.now
  end
end

module Identifiable
  @@counter = 0

  def id
    @id ||= "#{self.class.name}_#{@@counter += 1}"
  end
end

class Service
  include Loggable
  include Timestampable
  include Identifiable

  def process
    log "Processing..."
    touch
  end
end

service = Service.new
service.process
puts "  ID: #{service.id}"
puts "  Created: #{service.created_at.strftime('%Y-%m-%d %H:%M:%S')}"

# when to use mixins
puts "\n--- When to Use Mixins ---"
puts "  GOOD: shared behavior across unrelated classes"
puts "  BAD: mixin for only one class"
puts "  BAD: complex dependencies"

# anti-patterns
puts "\n--- Anti-patterns ---"
puts "  BAD: mixin with side effects"
puts "  BAD: mixin that depends on other mixins without explicit include"
puts "  GOOD: explicit dependency with include"

puts "\nSESSION43-OK"
