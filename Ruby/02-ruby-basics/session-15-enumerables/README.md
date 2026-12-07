# جلسه ۱۵ — Enumerables

## اهداف یادگیری
- Enumerable module چیست
- include Enumerable
- Core enumerable methods
- Custom enumerable classes
- Lazy enumerables
- Performance tips

## Enumerable چیست؟

Enumerable یک module است که iteration methods را به class می‌دهد. هر class که `each` را تعریف کند می‌تواند `include Enumerable` کند.

```ruby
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

range = MyRange.new(1, 5)
range.map { |x| x * 2 }   # => [2, 4, 6, 8, 10]
range.select(&:even?)      # => [2, 4]
range.sum                  # => 15
```

## Core Enumerable Methods

```ruby
# map/collect — transform
enum.map { |x| x * 2 }
enum.collect { |x| x * 2 }  # same

# select/find_all — filter true
enum.select { |x| x.even? }
enum.find_all { |x| x.even? }  # same

# reject — filter false
enum.reject { |x| x.even? }

# find/detect — first match
enum.find { |x| x > 3 }
enum.detect { |x| x > 3 }  # same

# find_index — index of first match
enum.find_index { |x| x > 3 }

# count — count matches
enum.count { |x| x.even? }

# any? — at least one match
enum.any? { |x| x > 3 }

# all? — all match
enum.all? { |x| x > 0 }

# none? — none match
enum.none? { |x| x < 0 }

# include? — check membership
enum.include?(3)

# min/max — extremes
enum.min
enum.max
enum.min_by { |x| x.abs }
enum.max_by { |x| x.abs }

# sort/sort_by — ordering
enum.sort
enum.sort_by { |x| -x }

# first/last — get elements
enum.first
enum.first(3)
enum.last
enum.last(3)

# take/drop — get subset
enum.take(3)
enum.drop(3)

# inject/reduce — accumulate
enum.inject(:+)
enum.inject(0) { |sum, x| sum + x }

# each_with_object — accumulate into object
enum.each_with_object([]) do |x, acc|
  acc << x * 2
end

# flat_map — map + flatten
enum.flat_map { |x| [x, x * 2] }

# group_by — group elements
enum.group_by { |x| x.even? }

# partition — split into two arrays
enum.partition { |x| x.even? }

# zip — combine with another enumerable
enum.zip(["a", "b", "c"])

# cycle — repeat infinitely
enum.cycle.first(6)

# chunk_while — group consecutive elements
enum.chunk_while { |a, b| b - a == 1 }

# slice_when — group by condition
enum.slice_when { |a, b| b - a != 1 }

# sum — sum elements
enum.sum
enum.sum(0) { |x| x * 2 }

# tally — count occurrences
enum.tally

# uniq — remove duplicates
enum.uniq

# compact — remove nils
enum.compact
```

## Lazy Enumerables

```ruby
# lazy — defer evaluation until needed
(1..Float::INFINITY).lazy.map { |x| x * 2 }.first(5)
# => [2, 4, 6, 8, 10]

# without lazy, this would hang forever
(1..Float::INFINITY).map { |x| x * 2 }.first(5)
# => hangs!

# lazy chains
(1..Float::INFINITY)
  .lazy
  .select(&:even?)
  .map { |x| x * x }
  .first(5)
# => [4, 16, 36, 64, 100]

# force — evaluate lazy enumerable
(1..10).lazy.map { |x| x * 2 }.force
# => [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
```

## Custom Enumerable

```ruby
# include Enumerable and define each
class Deck
  include Enumerable

  SUITS = [:hearts, :diamonds, :clubs, :spades]
  RANKS = [:A, :K, :Q, :J, :10, :9, :8, :7, :6, :5, :4, :3, :2]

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
deck.first(3)                    # first 3 cards
deck.select { |c| c[:suit] == :hearts }  # all hearts
deck.count                       # total cards
deck.map { |c| c[:rank] }        # all ranks
```

## Enumerable vs Array

```ruby
# Enumerable is lazy/streaming — processes one at a time
# Array is eager — creates all elements

# for large/infinite data, use lazy enumerable
# for finite data, arrays are simpler

# Enumerable methods return Enumerator if no block given
enum.map  # => Enumerator
(1..5).map  # => Enumerator
```

## Performance Tips

```ruby
# use lazy for large/infinite data
# use each_with_object instead of map + inject
# avoid creating intermediate arrays

# good
enum.each_with_object([]) do |x, acc|
  acc << x * 2 if x.even?
end

# bad
enum.map { |x| x * 2 }.select { |x| x.even? }
```

## کد این جلسه

`code/main.rb` — دمو enumerables.
