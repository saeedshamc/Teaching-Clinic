# جلسه ۱۰۰ — کد دمو: Hangman Game
require 'io/console'

puts "=== Hangman Game ==="

class HangmanGame
  WORDS = %w[
    ruby python javascript java golang rust swift kotlin
    programming computer algorithm database network
    software hardware internet website application
    development testing debugging deployment
    hangman puzzle mystery challenge adventure
  ].freeze

  HANGMAN_STAGES = [
    <<~'ART',
      +---+
      |
      |
      |
      |
      |
      +---+
    ART
    <<~'ART',
      +---+
      |   |
      |   O
      |
      |
      |
      +---+
    ART
    <<~'ART',
      +---+
      |   |
      |   O
      |   |
      |   |
      |
      +---+
    ART
    <<~'ART',
      +---+
      |   |
      |   O
      |  /|
      |   |
      |
      +---+
    ART
    <<~'ART',
      +---+
      |   |
      |   O
      |  /|\\
      |   |
      |
      +---+
    ART
    <<~'ART',
      +---+
      |   |
      |   O
      |  /|\\
      |   |
      |  /
      +---+
    ART
    <<~'ART',
      +---+
      |   |
      |   O
      |  /|\\
      |   |
      |  / \\
      +---+
    ART
  ].freeze

  attr_reader :word, :guesses, :wrong_guesses, :max_wrong

  def initialize(word: nil, max_wrong: 6)
    @word = word || WORDS.sample
    @guesses = []
    @wrong_guesses = []
    @max_wrong = max_wrong
    @game_over = false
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
    return :duplicate if @guesses.include?(letter.downcase) || @wrong_guesses.include?(letter.downcase)

    letter = letter.downcase
    if @word.downcase.include?(letter)
      @guesses << letter
      :correct
    else
      @wrong_guesses << letter
      :wrong
    end

    check_game_over
    @game_over ? :game_over : (@word.downcase.chars.uniq - [" "] - @guesses).empty? ? :win : :continue
  end

  def check_game_over
    @game_over = @wrong_guesses.length >= @max_wrong || won?
  end

  def won?
    (@word.downcase.chars.uniq - [" "] - @guesses).empty?
  end

  def lost?
    @wrong_guesses.length >= @max_wrong
  end

  def display
    stage = @wrong_guesses.length
    puts HANGMAN_STAGES[stage]
    puts
    puts "Word: #{display_word}"
    puts "Wrong guesses: #{@wrong_guesses.join(', ')}"
    puts "Guesses left: #{@max_wrong - @wrong_guesses.length}"
    puts
  end

  def play_interactive
    puts "=== Hangman ==="
    puts "Guess the word! You have #{@max_wrong} wrong guesses."
    puts

    until @game_over
      display
      print "Enter a letter: "
      input = gets&.strip&.downcase

      if input.nil? || input.empty?
        puts "Please enter a letter."
        next
      end

      letter = input[0]
      result = make_guess(letter)

      case result
      when :correct
        puts "✓ Correct!"
      when :wrong
        puts "✗ Wrong!"
      when :duplicate
        puts "Already guessed."
      when :invalid
        puts "Game over."
        break
      when :win
        puts "\n🎉 You win! The word was: #{@word}"
        break
      when :game_over
        puts "\n💀 Game over! The word was: #{@word}"
        break
      else
        # continue
      end

      puts
    end

    puts "\nPlay again? (y/n): "
    answer = gets&.strip&.downcase
    if answer == "y"
      HangmanGame.new.play_interactive
    end
  end
end

# Demo — automated game
puts "--- Automated demo ---"
game = HangmanGame.new(word: "ruby")

# Simulate guesses
puts "Word to guess: ruby"
puts "Guesses: r, u, b, y (correct), x, z (wrong)"
puts

game.make_guess("r")
game.make_guess("u")
game.make_guess("b")
game.make_guess("y")
game.make_guess("x")
game.make_guess("z")

game.display
puts "Result: #{game.won? ? 'WIN' : 'LOSE'}"
puts "Word: #{game.word}"

# Test loss
game2 = HangmanGame.new(word: "test", max_wrong: 3)
puts "\n--- Loss test ---"
game2.make_guess("x")
game2.make_guess("y")
game2.make_guess("z")
game2.display
puts "Result: #{game2.lost? ? 'LOSE' : 'WIN'}"

puts "\nHANGMAN OK"
