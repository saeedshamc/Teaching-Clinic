# پروژهٔ جلسه ۵۴ — Library Management Solution
puts "=== Library Management ==="

# Mixins
module Identifiable
  @@counter = 0
  def id
    @id ||= "#{self.class.name}_#{@@counter += 1}"
  end
end

module Timestampable
  def created_at
    @created_at ||= Time.now
  end
end

module Loggable
  def log(message)
    puts "  [#{self.class}] #{message}"
  end
end

module Taggable
  def tags
    @tags ||= []
  end
  def add_tag(tag)
    tags << tag unless tags.include?(tag)
  end
end

# Base entity
class Entity
  include Identifiable
  include Timestampable
  include Loggable
  def initialize
    log "Initialized"
  end
end

# Book hierarchy
class Book < Entity
  include Comparable
  include Taggable

  attr_reader :title, :author, :isbn, :available

  def initialize(title, author, isbn)
    @title = title
    @author = author
    @isbn = isbn
    @available = true
    super()
  end

  def <=>(other)
    title <=> other.title
  end

  def checkout
    raise "Book not available" unless @available
    @available = false
    log "Checked out"
  end

  def return
    @available = true
    log "Returned"
  end
end

class DigitalBook < Book
  attr_reader :format, :size

  def initialize(title, author, isbn, format, size)
    super(title, author, isbn)
    @format = format
    @size = size
    add_tag("digital")
  end
end

class PhysicalBook < Book
  attr_reader :pages, :publisher

  def initialize(title, author, isbn, pages, publisher)
    super(title, author, isbn)
    @pages = pages
    @publisher = publisher
    add_tag("physical")
  end
end

# Member
class Member < Entity
  attr_reader :name, :email, :loans

  def initialize(name, email)
    @name = name
    @email = email
    @loans = []
    super()
  end

  def borrow(book)
    book.checkout
    @loans << {book: book, borrowed_at: Time.now}
    log "Borrowed #{book.title}"
  end

  def return_book(book)
    loan = @loans.find { |l| l[:book] == book }
    raise "Book not borrowed" unless loan
    book.return
    @loans.delete(loan)
    log "Returned #{book.title}"
  end

  def borrowed_books
    @loans.map { |l| l[:book] }
  end
end

# Library
class Library
  include Enumerable

  attr_reader :books, :members

  def initialize
    @books = []
    @members = []
  end

  def each(&block)
    @books.each(&block)
  end

  def add_book(book)
    @books << book
  end

  def add_member(member)
    @members << member
  end

  def find_book(title)
    @books.find { |b| b.title == title }
  end

  def find_member(email)
    @members.find { |m| m.email == email }
  end

  def available_books
    @books.select(&:available)
  end
end

# Create library
puts "Creating library..."
library = Library.new

# Add books
ruby_book = PhysicalBook.new("Ruby Programming", "Matz", "978-0-13-468599-1", 300, "Addison-Wesley")
clean_code = PhysicalBook.new("Clean Code", "Robert Martin", "978-0-13-235088-4", 464, "Prentice Hall")
design_patterns = PhysicalBook.new("Design Patterns", "GoF", "978-0-201-63361-0", 395, "Addison-Wesley")
ruby_course = DigitalBook.new("Ruby Course", "Online", "DIG-001", "video", "2.5GB")

library.add_book(ruby_book)
library.add_book(clean_code)
library.add_book(design_patterns)
library.add_book(ruby_course)

# Add tags
ruby_book.add_tag("programming")
ruby_book.add_tag("ruby")
clean_code.add_tag("programming")
design_patterns.add_tag("programming")
design_patterns.add_tag("design")
ruby_course.add_tag("programming")
ruby_course.add_tag("ruby")

# Add members
alice = Member.new("Alice", "alice@example.com")
bob = Member.new("Bob", "bob@example.com")

library.add_member(alice)
library.add_member(bob)

# Borrow books
puts "\nBorrowing books..."
alice.borrow(ruby_book)
alice.borrow(clean_code)
bob.borrow(design_patterns)
bob.borrow(ruby_course)

# Display
puts "\nLibrary books:"
library.each do |book|
  status = book.available ? "Available" : "Borrowed"
  puts "  #{book.title} by #{book.author} - #{status}"
end

puts "\nSorted books:"
library.sort.each { |b| puts "  #{b.title}" }

puts "\nMembers:"
library.members.each do |m|
  puts "  #{m.name} <#{m.email}>"
  puts "    Borrowed: #{m.borrowed_books.map(&:title).join(", ")}"
end

puts "\nBook tags:"
library.each do |book|
  puts "  #{book.title}: #{book.tags.join(", ")}"
end

puts "\nAvailable books:"
library.available_books.each { |b| puts "  #{b.title}" }

puts "\nSESSION54-OK"
