# جلسه ۱۵ — Enumerables Demo
puts "=== Enumerables Demo ==="

# Custom enumerable
puts "\n--- Custom Enumerable ---"
class MyRange
  include Enumerable

  def initialize(start, finish)
    @start = start
    @finish = finish
  end

  def each
    current = @start
    while current <= @finish
      yield current
      current += 1
    end
  end
end

range = MyRange.new(1, 10)
puts "Map: #{range.map { |x| x * 2 }.inspect}"
puts "Select even: #{range.select(&:even?).inspect}"
puts "Sum: #{range.sum}"
puts "Count: #{range.count}"
puts "First 3: #{range.first(3).inspect}"
puts "Last 3: #{range.to_a.last(3).inspect}"
puts "Take 3: #{range.take(3).inspect}"
puts "Drop 3: #{range.drop(3).inspect}"

# Core methods
puts "\n--- Core Methods ---"
enum = MyRange.new(1, 10)
puts "find (>5): #{enum.find { |x| x > 5 }}"
puts "find_index (>5): #{enum.find_index { |x| x > 5 }}"
puts "any? (>5): #{enum.any? { |x| x > 5 }}"
puts "all? (>0): #{enum.all? { |x| x > 0 }}"
puts "none? (<0): #{enum.none? { |x| x < 0 }}"
puts "include?(5): #{enum.include?(5)}"
puts "min: #{enum.min}"
puts "max: #{enum.max}"
puts "min_by abs: #{enum.min_by { |x| x.abs }}"
puts "sort_by -x: #{enum.sort_by { |x| -x }.inspect}"
puts "inject(:+): #{enum.inject(:+)}"
puts "each_with_object: #{enum.each_with_object([]) { |x, acc| acc << x * 2 }.inspect}"
puts "flat_map: #{enum.flat_map { |x| [x, x * 2] }.first(6).inspect}"
puts "group_by even: #{enum.group_by(&:even?).inspect}"
puts "partition even: #{enum.partition(&:even?).inspect}"
puts "zip: #{enum.zip(['a', 'b', 'c']).first(3).inspect}"
puts "tally: #{[1, 2, 2, 3, 3, 3].tally.inspect}"
puts "uniq: #{[1, 2, 2, 3, 3].uniq.inspect}"

# Lazy enumerables
puts "\n--- Lazy Enumerables ---"
lazy_result = (1..Float::INFINITY).lazy.map { |x| x * 2 }.first(5)
puts "Lazy first 5: #{lazy_result.inspect}"

lazy_chain = (1..Float::INFINITY)
  .lazy
  .select(&:even?)
  .map { |x| x * x }
  .first(5)
puts "Lazy chain: #{lazy_chain.inspect}"

# Custom enumerable with data
puts "\n--- Deck ---"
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

deck = Deck.new
puts "Total cards: #{deck.count}"
puts "First 3: #{deck.first(3).inspect}"
puts "Hearts count: #{deck.count { |c| c[:suit] == :hearts }}"
puts "Aces: #{deck.select { |c| c[:rank] == "A" }.map { |c| c[:suit] }.inspect}"

puts "\nSESSION15-OK"
