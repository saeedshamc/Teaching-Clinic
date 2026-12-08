# پاسخ تمرین‌های جلسه ۱۰۰

## آسان

### ۱
```ruby
def display_word
  @word.chars.map do |char|
    if @guesses.include?(char.downcase) || char =~ /[\s\d]/
      char
    else
      "_"
    end
  end.join(" ")
end
```

### ۲
```ruby
def guess_word(word_guess)
  if word_guess.downcase == @word.downcase
    @guesses = @word.downcase.chars.uniq
    :win
  else
    @wrong_guesses << "word"
    :wrong
  end
end
```

## متوسط

### ۳
```ruby
class ScoreTracker
  def initialize
    @wins = 0
    @losses = 0
    @streak = 0
  end

  def record(win)
    win ? @wins += 1 : @losses += 1
    @streak = win ? @streak + 1 : 0
  end
end
```

### ۴
```ruby
DIFFICULTY = { easy: 4, medium: 6, hard: 8 }.freeze

def initialize(difficulty: :medium)
  @max_wrong = DIFFICULTY[difficulty]
end
```

## سخت

### ۵
```ruby
WORDS = {
  animals: %w[cat dog elephant lion tiger bear],
  programming: %w[ruby python javascript java golang],
  food: %w[pizza burger sushi pasta salad]
}.freeze
```

### ۶
```ruby
def hint
  first = @word[0].downcase
  @guesses << first unless @guesses.include?(first)
  puts "Hint: first letter is '#{first}'"
end
```
