# پروژهٔ جلسه ۲۱ — Iterator Framework Solution
puts "=== Iterator Framework ==="

# Iterator framework
class IteratorFramework
  def self.each_with_yield(collection)
    collection.each { |item| yield item }
  end

  def self.map_with_yield(collection)
    collection.map { |item| yield item }
  end

  def self.select_with_yield(collection)
    collection.select { |item| yield item }
  end

  def self.with_block(&block)
    block.call(1)
    block.call(2)
    block.call(3)
  end

  def self.maybe_yield
    if block_given?
      yield
    else
      "No block"
    end
  end
end

# Custom iterators
class Playlist
  include Enumerable

  def initialize(songs)
    @songs = songs
  end

  def each
    @songs.each { |song| yield song }
  end
end

class Deck
  include Enumerable

  SUITS = [:hearts, :diamonds, :clubs, :spades]
  RANKS = ["A", "K", "Q", "J", "10", "9", "8", "7", "6", "5", "4", "3", "2"]

  def initialize
    @cards = SUITS.flat_map do |suit|
      RANKS.map { |rank| { suit: suit, rank: rank } }
    end
  end

  def each
    @cards.each { |card| yield card }
  end
end

# Test framework
puts "Framework methods:"
puts "  each_with_yield:"
IteratorFramework.each_with_yield([1, 2, 3]) { |x| print "#{x} " }
puts ""
puts "  map_with_yield: #{IteratorFramework.map_with_yield([1, 2, 3]) { |x| x * 2 }.inspect}"
puts "  select_with_yield: #{IteratorFramework.select_with_yield([1, 2, 3, 4]) { |x| x.even? }.inspect}"
puts "  with_block: #{IteratorFramework.with_block { |x| x * 10 }.inspect}"
puts "  maybe_yield (with block): #{IteratorFramework.maybe_yield { "Has block" }}"
puts "  maybe_yield (no block): #{IteratorFramework.maybe_yield}"

# Test custom iterables
puts "\nPlaylist:"
playlist = Playlist.new(["Song A", "Song B", "Song C"])
puts "  All: #{playlist.to_a.inspect}"
puts "  First 2: #{playlist.first(2).inspect}"
puts "  Map upcase: #{playlist.map(&:upcase).inspect}"

puts "\nDeck:"
deck = Deck.new
puts "  Total cards: #{deck.count}"
puts "  Hearts: #{deck.count { |c| c[:suit] == :hearts }}"
puts "  First 3: #{deck.first(3).map { |c| "#{c[:rank]} of #{c[:suit]}" }.inspect}"

# External iterator
puts "\nExternal iterator:"
class ArrayIterator
  def initialize(array)
    @array = array
    @index = 0
  end

  def next
    return nil if @index >= @array.size
    @array[@index].tap { @index += 1 }
  end

  def peek
    @array[@index]
  end

  def rewind
    @index = 0
  end

  def has_next?
    @index < @array.size
  end
end

iter = ArrayIterator.new([10, 20, 30, 40])
puts "  Iterating:"
while iter.has_next?
  puts "    #{iter.next}"
end
puts "  Peek after end: #{iter.peek.inspect}"
iter.rewind
puts "  After rewind, next: #{iter.next}"

puts "\nPROJECT-COMPLETE"
