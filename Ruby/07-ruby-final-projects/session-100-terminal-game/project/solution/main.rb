# پاسخ پروژه جلسه ۱۰۰ — Terminal Game (Hangman)
puts "=== Terminal Game Project ==="

class HangmanGame
  WORDS = {
    animals: %w[elephant giraffe kangaroo penguin dolphin octopus],
    programming: %w[ruby python javascript rust golang kotlin],
    space: %w[galaxy nebula quasar pulsar asteroid comet]
  }.freeze

  HANGMAN_STAGES = [
    "+---+\n|   |\n|   |\n|   |\n|   |\n|   |\n+---+",
    "+---+\n|   |\n|   O\n|   |\n|   |\n|   |\n+---+",
    "+---+\n|   |\n|   O\n|   |\n|   |\n|   |\n+---+",
    "+---+\n|   |\n|   O\n|  /|\n|   |\n|   |\n+---+",
    "+---+\n|   |\n|   O\n|  /|\\\n|   |\n|   |\n+---+",
    "+---+\n|   |\n|   O\n|  /|\\\n|   |\n|  /\n+---+",
    "+---+\n|   |\n|   O\n|  /|\\\n|   |\n|  / \\\n+---+"
  ].freeze

  DIFFICULTY = { easy: 4, medium: 6, hard: 8 }.freeze

  attr_reader :word, :category, :guesses, :wrong_guesses, :max_wrong

  def initialize(category: :animals, difficulty: :medium, word: nil)
    @category = category
    @max_wrong = DIFFICULTY[difficulty]
    @word = word || WORDS[category].sample
    @guesses = []
    @wrong_guesses = []
    @game_over = false
    @score = 0
  end

  def display_word
    @word.chars.map do |char|
      if @guesses.include?(char.downcase) || char == " "
        char
      else
        "_"
      end
    end.join(" ")
  end

  def make_guess(letter)
    return :invalid if @game_over
    letter = letter.downcase
    return :duplicate if @guesses.include?(letter) || @wrong_guesses.include?(letter)

    if @word.downcase.include?(letter)
      @guesses << letter
      check_win
    else
      @wrong_guesses << letter
      check_loss
    end
  end

  def check_win
    remaining = @word.downcase.chars.uniq - [" "] - @guesses
    if remaining.empty?
      @game_over = true
      @score = 100 + (@max_wrong - @wrong_guesses.length) * 10
      :win
    else
      :continue
    end
  end

  def check_loss
    if @wrong_guesses.length >= @max_wrong
      @game_over = true
      :lose
    else
      :wrong
    end
  end

  def won?
    @score > 0
  end

  def lost?
    @game_over && @score == 0
  end

  def display
    stage = [@wrong_guesses.length, HANGMAN_STAGES.length - 1].min
    puts HANGMAN_STAGES[stage]
    puts
    puts "Category: #{@category}"
    puts "Word: #{display_word}"
    puts "Wrong: #{@wrong_guesses.join(', ')}"
    puts "Left: #{@max_wrong - @wrong_guesses.length}"
    puts "Score: #{@score}"
    puts
  end

  def play_interactive
    puts "=== Hangman ==="
    puts "Category: #{@category} | Difficulty: #{@max_wrong} wrong guesses"
    puts

    until @game_over
      display
      print "Guess a letter: "
      input = gets&.strip&.downcase
      break if input.nil?

      result = make_guess(input[0])
      case result
      when :win
        puts "\n🎉 You win! Word: #{@word} | Score: #{@score}"
        break
      when :lose
        puts "\n💀 Game over! Word was: #{@word}"
        break
      when :wrong
        puts "✗ Wrong!"
      when :duplicate
        puts "Already guessed."
      end
      puts
    end
  end
end

# Score tracker
class ScoreTracker
  attr_reader :games, :wins, :losses, :best_streak

  def initialize
    @games = 0
    @wins = 0
    @losses = 0
    @streak = 0
    @best_streak = 0
  end

  def record(win)
    @games += 1
    if win
      @wins += 1
      @streak += 1
      @best_streak = [@best_streak, @streak].max
    else
      @losses += 1
      @streak = 0
    end
  end

  def summary
    "Games: #{@games} | Wins: #{@wins} | Losses: #{@losses} | Best streak: #{@best_streak}"
  end
end

# Demo
puts "--- Automated demo ---"
tracker = ScoreTracker.new

# Win game
game1 = HangmanGame.new(category: :animals, word: "cat", difficulty: :easy)
puts "Game 1: animals/cat"
%w[c a t].each { |l| game1.make_guess(l) }
game1.display
tracker.record(game1.won?)
puts "Result: #{game1.won? ? 'WIN' : 'LOSE'} | Score: #{game1.instance_variable_get(:@score)}"

# Lose game
game2 = HangmanGame.new(category: :space, word: "galaxy", difficulty: :easy)
puts "\nGame 2: space/galaxy"
%w[z w v q].each { |l| game2.make_guess(l) }
game2.display
tracker.record(game2.won?)
puts "Result: #{game2.won? ? 'WIN' : 'LOSE'}"

puts "\n#{tracker.summary}"

# Interactive mode (commented out for demo)
# HangmanGame.new(category: :programming).play_interactive

puts "\nPROJECT-COMPLETE"
