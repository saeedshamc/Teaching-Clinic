# پروژهٔ جلسه ۲۶ — Enumerable Library Solution
puts "=== Enumerable Library ==="

# Custom enumerables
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

class Fibonacci
  include Enumerable

  def initialize(limit)
    @limit = limit
  end

  def each
    a, b = 0, 1
    @limit.times do
      yield a
      a, b = b, a + b
    end
  end
end

# Test playlist
puts "Playlist:"
playlist = Playlist.new(["Song A", "Song B", "Song C", "Song D"])
puts "  All: #{playlist.to_a.inspect}"
puts "  First 2: #{playlist.first(2).inspect}"
puts "  Map upcase: #{playlist.map(&:upcase).inspect}"
puts "  Select: #{playlist.select { |s| s.include?('A') }.inspect}"

# Test deck
puts "\nDeck:"
deck = Deck.new
puts "  Total cards: #{deck.count}"
puts "  Hearts: #{deck.count { |c| c[:suit] == :hearts }}"
puts "  Aces: #{deck.select { |c| c[:rank] == "A" }.map { |c| c[:suit] }.inspect}"
puts "  First 5: #{deck.first(5).map { |c| "#{c[:rank]} of #{c[:suit]}" }.inspect}"

# Test fibonacci
puts "\nFibonacci:"
fib = Fibonacci.new(10)
puts "  Sequence: #{fib.to_a.inspect}"
puts "  Sum: #{fib.sum}"
puts "  Select even: #{fib.select(&:even?).inspect}"

# Lazy enumerator demo
puts "\nLazy enumerator:"
puts "  (1..Float::INFINITY).lazy.map { |x| x * 2 }.first(5): #{(1..Float::INFINITY).lazy.map { |x| x * 2 }.first(5).inspect}"
puts "  (1..Float::INFINITY).lazy.select(&:even?).map { |x| x * x }.first(5): #{(1..Float::INFINITY).lazy.select(&:even?).map { |x| x * x }.first(5).inspect}"

# Performance demo
puts "\nPerformance:"
require 'benchmark'
large = (1..10_000).to_a
puts "  map+select: #{Benchmark.measure { large.map { |x| x * 2 }.select(&:even?) }.real.round(4)}s"
puts "  each_with_object: #{Benchmark.measure { large.each_with_object([]) { |x, acc| acc << x * 2 if x.even? } }.real.round(4)}s"
puts "  lazy: #{Benchmark.measure { large.lazy.map { |x| x * 2 }.select(&:even?).force }.real.round(4)}s"

puts "\nPROJECT-COMPLETE"
