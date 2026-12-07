# پروژهٔ جلسه ۳۶ — Library Management Solution
puts "=== Library Management ==="

class Book
  attr_reader :title, :author, :isbn

  def initialize(title, author, isbn)
    @title = title
    @author = author
    @isbn = isbn
  end

  def ==(other)
    other.is_a?(Book) && @isbn == other.isbn
  end

  def to_s
    "#{@title} by #{@author} (ISBN: #{@isbn})"
  end
end

class Member
  attr_reader :name, :id, :borrowed_books

  def initialize(name, id)
    @name = name
    @id = id
    @borrowed_books = []
  end

  def borrow(book)
    @borrowed_books << book
  end

  def return_book(book)
    @borrowed_books.delete(book)
  end

  def to_s
    "#{@name} (ID: #{@id}) — #{@borrowed_books.size} books"
  end
end

class Library
  @@total_books = 0
  @@total_members = 0

  attr_reader :books, :members

  def initialize
    @books = []
    @members = []
  end

  def add_book(book)
    @books << book
    @@total_books += 1
  end

  def add_member(member)
    @members << member
    @@total_members += 1
  end

  def find_book(isbn)
    @books.find { |b| b.isbn == isbn }
  end

  def find_member(id)
    @members.find { |m| m.id == id }
  end

  def self.total_books
    @@total_books
  end

  def self.total_members
    @@total_members
  end

  def stats
    puts "  Books: #{Library.total_books}"
    puts "  Members: #{Library.total_members}"
    puts "  Available books: #{@books.size}"
  end
end

# Create library
library = Library.new

# Add books
book1 = Book.new("Ruby Programming", "Matz", "978-0-13-468599-1")
book2 = Book.new("Clean Code", "Robert Martin", "978-0-13-235088-4")
book3 = Book.new("Design Patterns", "GoF", "978-0-201-63361-0")

library.add_book(book1)
library.add_book(book2)
library.add_book(book3)

# Add members
member1 = Member.new("Alice", "M001")
member2 = Member.new("Bob", "M002")

library.add_member(member1)
library.add_member(member2)

# Borrow books
member1.borrow(book1)
member1.borrow(book2)
member2.borrow(book3)

# Display
puts "Library contents:"
library.books.each { |b| puts "  #{b}" }

puts "\nMembers:"
library.members.each { |m| puts "  #{m}" }

puts "\nFind book by ISBN:"
found = library.find_book("978-0-13-235088-4")
puts "  #{found}" if found

puts "\nFind member by ID:"
found = library.find_member("M001")
puts "  #{found}" if found

puts "\nBook equality:"
book1_copy = Book.new("Ruby Programming", "Matz", "978-0-13-468599-1")
puts "  book1 == book1_copy: #{book1 == book1_copy}"
puts "  book1 == book2: #{book1 == book2}"

puts "\nLibrary stats:"
library.stats

puts "\nPROJECT-COMPLETE"
