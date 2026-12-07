# پروژهٔ جلسه ۱۵ — Enumerable Library Solution
puts "=== Enumerable Library ==="

# Custom enumerable classes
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

# Test playlist
puts "Playlist:"
playlist = Playlist.new(["Song A", "Song B", "Song C", "Song D"])
puts "  All: #{playlist.to_a.inspect}"
puts "  First 2: #{playlist.first(2).inspect}"
puts "  Select: #{playlist.select { |s| s.include?('A') }.inspect}"
puts "  Map upcase: #{playlist.map(&:upcase).inspect}"

# Test deck
puts "\nDeck:"
deck = Deck.new
puts "  Total cards: #{deck.count}"
puts "  Hearts: #{deck.count { |c| c[:suit] == :hearts }}"
puts "  Aces: #{deck.select { |c| c[:rank] == "A" }.map { |c| c[:suit] }.inspect}"
puts "  First 5: #{deck.first(5).map { |c| "#{c[:rank]} of #{c[:suit]}" }.inspect}"

# Lazy enumerable demo
puts "\nLazy enumerables:"
puts "  (1..Float::INFINITY).lazy.map { |x| x * 2 }.first(5): #{(1..Float::INFINITY).lazy.map { |x| x * 2 }.first(5).inspect}"
puts "  (1..Float::INFINITY).lazy.select(&:even?).map { |x| x * x }.first(5): #{(1..Float::INFINITY).lazy.select(&:even?).map { |x| x * x }.first(5).inspect}"

# Each with object
puts "\nEach with object:"
result = (1..10).each_with_object({ sum: 0, count: 0 }) do |x, acc|
  acc[:sum] += x
  acc[:count] += 1
end
puts "  Result: #{result.inspect}"

# Group by
puts "\nGroup by:"
numbers = (1..20).to_a
puts "  Even/Odd: #{numbers.group_by(&:even?).inspect}"
puts "  By tens: #{numbers.group_by { |x| x / 10 }.inspect}"

# Partition
puts "\nPartition:"
evens, odds = numbers.partition(&:even?)
puts "  Evens: #{evens.first(5).inspect}..."
puts "  Odds: #{odds.first(5).inspect}..."

# Performance demo
puts "\nPerformance:"
require 'benchmark'
large = (1..10_000).to_a
puts "  map+select: #{Benchmark.measure { large.map { |x| x * 2 }.select(&:even?) }.real.round(4)}s"
puts "  each_with_object: #{Benchmark.measure { large.each_with_object([]) { |x, acc| acc << x * 2 if x.even? } }.real.round(4)}s"
puts "  lazy: #{Benchmark.measure { large.lazy.map { |x| x * 2 }.select(&:even?).force }.real.round(4)}s"

puts "\nPROJECT-COMPLETE"
