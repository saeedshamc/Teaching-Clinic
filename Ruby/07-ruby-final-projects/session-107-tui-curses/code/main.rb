# جلسه ۱۰۷ — کد دمو: TUI Framework
require 'io/console'

puts "=== TUI Framework (ANSI) ==="

# ANSI escape sequences
module ANSI
  RESET = "\e[0m"
  CLEAR = "\e[2J\e[H"
  HIDE_CURSOR = "\e[?25l"
  SHOW_CURSOR = "\e[?25h"

  COLORS = {
    black: 30, red: 31, green: 32, yellow: 33,
    blue: 34, magenta: 35, cyan: 36, white: 37
  }.freeze

  BG_COLORS = {
    black: 40, red: 41, green: 42, yellow: 43,
    blue: 44, magenta: 45, cyan: 46, white: 47
  }.freeze

  def self.color(text, fg: nil, bg: nil, bold: false, reverse: false)
    codes = []
    codes << 1 if bold
    codes << 7 if reverse
    codes << COLORS[fg] if fg
    codes << BG_COLORS[bg] if bg
    return text if codes.empty?
    "\e[#{codes.join(';')}m#{text}#{RESET}"
  end

  def self.cursor(row, col)
    "\e[#{row};#{col}H"
  end

  def self.move_up(n) "\e[#{n}A" end
  def self.move_down(n) "\e[#{n}B" end
  def self.move_right(n) "\e[#{n}C" end
  def self.move_left(n) "\e[#{n}D" end

  def self.clear_line
    "\e[2K"
  end
end

# Screen buffer
class Screen
  attr_reader :width, :height

  def initialize(width = 80, height = 24)
    @width = width
    @height = height
    @buffer = Array.new(height) { Array.new(width, " ") }
    @cursor_row = 0
    @cursor_col = 0
  end

  def clear
    @buffer = Array.new(@height) { Array.new(@width, " ") }
    self
  end

  def put(row, col, text)
    return self if row < 0 || row >= @height || col < 0 || col >= @width
    text.each_char.with_index do |char, i|
      c = col + i
      @buffer[row][c] = char if c < @width
    end
    self
  end

  def put_styled(row, col, text, **style)
    # For simplicity, just put text (ANSI styling handled at render)
    put(row, col, text)
  end

  def hline(row, col, length, char = "─")
    put(row, col, char * length)
    self
  end

  def vline(row, col, length, char = "│")
    length.times { |i| put(row + i, col, char) }
    self
  end

  def box(row, col, width, height, title: nil)
    # Top border
    put(row, col, "┌" + "─" * (width - 2) + "┐")
    # Bottom border
    put(row + height - 1, col, "└" + "─" * (width - 2) + "┘")
    # Sides
    (1...height - 1).each do |r|
      put(row + r, col, "│")
      put(row + r, col + width - 1, "│")
    end
    # Title
    put(row, col + 2, " #{title} ") if title
    self
  end

  def render
    ANSI::CLEAR + @buffer.map { |row| row.join.rstrip }.join("\n")
  end

  def cursor_position
    [@cursor_row, @cursor_col]
  end

  def set_cursor(row, col)
    @cursor_row = row
    @cursor_col = col
    self
  end
end

# Widget base class
class Widget
  attr_accessor :x, :y, :width, :height, :visible, :focused

  def initialize(x = 0, y = 0, width = 10, height = 1)
    @x = x
    @y = y
    @width = width
    @height = height
    @visible = true
    @focused = false
    @children = []
  end

  def render(screen)
    return self unless @visible
    render_self(screen)
    @children.each { |c| c.render(screen) }
    self
  end

  def render_self(screen)
    # Override in subclasses
  end

  def add_child(child)
    @children << child
    child
  end

  def handle_key(key)
    # Override in subclasses
    false
  end

  def contains?(row, col)
    row >= @y && row < @y + @height && col >= @x && col < @x + @width
  end
end

# Label widget
class Label < Widget
  attr_accessor :text, :fg, :bg, :bold

  def initialize(x, y, text, width = text.length, **style)
    super(x, y, width, 1)
    @text = text
    @fg = style[:fg]
    @bg = style[:bg]
    @bold = style[:bold] || false
  end

  def render_self(screen)
    screen.put(@y, @x, @text)
  end
end

# Button widget
class Button < Widget
  attr_accessor :label, :on_click, :fg

  def initialize(x, y, label, width = nil, &block)
    super(x, y, width || label.length + 4, 1)
    @label = label
    @on_click = block
    @focused = false
  end

  def render_self(screen)
    text = "[ #{@label} ]"
    if @focused
      screen.put(@y, @x, ANSI.color(text, reverse: true))
    else
      screen.put(@y, @x, text)
    end
  end

  def handle_key(key)
    if key == :enter || key == :return
      @on_click&.call
      true
    else
      false
    end
  end
end

# Input widget
class Input < Widget
  attr_accessor :value, :placeholder, :cursor_pos

  def initialize(x, y, width = 20, placeholder: "")
    super(x, y, width, 1)
    @value = ""
    @placeholder = placeholder
    @cursor_pos = 0
  end

  def render_self(screen)
    display = @value.empty? ? @placeholder : @value
    # Truncate to width
    display = display[0, @width - 2]
    screen.put(@y, @x, "#{display}|")
  end

  def handle_key(key)
    case key
    when :backspace, :delete
      if @cursor_pos > 0
        @value = @value[0...@cursor_pos - 1] + @value[@cursor_pos..]
        @cursor_pos -= 1
      end
    when :left
      @cursor_pos = [@cursor_pos - 1, 0].max
    when :right
      @cursor_pos = [@cursor_pos + 1, @value.length].min
    when String
      @value = @value[0...@cursor_pos] + key + @value[@cursor_pos..]
      @cursor_pos += 1
    end
    true
  end
end

# List widget
class List < Widget
  attr_accessor :items, :selected_index, :on_select

  def initialize(x, y, width = 30, height = 5, items: [], &block)
    super(x, y, width, height)
    @items = items
    @selected_index = 0
    @on_select = block
  end

  def render_self(screen)
    @items.each_with_index do |item, i|
      next if i >= @height
      row = @y + i
      if i == @selected_index
        screen.put(row, @x, "> #{item}")
      else
        screen.put(row, @x, "  #{item}")
      end
    end
  end

  def handle_key(key)
    case key
    when :up
      @selected_index = [@selected_index - 1, 0].max
    when :down
      @selected_index = [@selected_index + 1, @items.length - 1].min
    when :enter, :return
      @on_select&.call(@items[@selected_index]) if @items[@selected_index]
    end
    true
  end
end

# Progress bar widget
class ProgressBar < Widget
  attr_accessor :value, :max_value

  def initialize(x, y, width = 30, max_value = 100)
    super(x, y, width, 1)
    @value = 0
    @max_value = max_value
  end

  def render_self(screen)
    pct = @max_value > 0 ? (@value.to_f / @max_value) : 0
    filled = (pct * @width).round
    bar = "█" * filled + "░" * (@width - filled)
    screen.put(@y, @x, "[#{bar}] #{(@value * 100.0 / @max_value).round}%")
  end
end

# Application
class TUIApp
  attr_reader :screen, :widgets, :focused_widget

  def initialize(width = 80, height = 24)
    @screen = Screen.new(width, height)
    @widgets = []
    @focused_widget = nil
    @running = false
  end

  def add_widget(widget)
    @widgets << widget
    @focused_widget ||= widget
    widget
  end

  def run
    @running = true
    print ANSI::HIDE_CURSOR

    loop do
      render
      key = read_key
      break unless key
      handle_key(key)
      break unless @running
    end
  ensure
    print ANSI::SHOW_CURSOR
    puts ANSI::CLEAR
  end

  def render
    @screen.clear
    @widgets.each { |w| w.render(@screen) }
    print @screen.render
    STDOUT.flush
  end

  def handle_key(key)
    @focused_widget&.handle_key(key)
  end

  def quit
    @running = false
  end

  private

  def read_key
    char = STDIN.getch
    return nil if char.nil?

    case char
    when "\e"
      # Escape sequence
      seq = STDIN.getch
      case seq
      when "["
        code = STDIN.getch
        case code
        when "A" then :up
        when "B" then :down
        when "C" then :right
        when "D" then :left
        else code
        end
      else
        char
      end
    when "\r", "\n"
      :enter
    when "\x7F", "\b"
      :backspace
    else
      char
    end
  rescue IOError
    nil
  end
end

# Demo app
puts "=== TUI Demo ==="
puts "This is a non-interactive demo of the TUI framework."
puts "In a real terminal, this would show an interactive UI."
puts "\nWidgets demonstrated:"
puts "  - Label"
puts "  - Button"
puts "  - Input"
puts "  - List"
puts "  - ProgressBar"

# Simulate rendering without interactive input
screen = Screen.new(60, 20)
screen.box(2, 5, 50, 14, title: "TUI Demo")

Label.new(8, 4, "Welcome to TUI Framework", fg: :cyan, bold: true).render(screen)
Button.new(8, 6, "Click Me").render(screen)
Input.new(8, 8, 30, placeholder: "Type here...").render(screen)
List.new(8, 10, 40, 3, items: ["Item 1", "Item 2", "Item 3"]).render(screen)
ProgressBar.new(8, 14, 30).tap { |p| p.value = 65 }.render(screen)

puts "\n" + screen.render
puts "\nTUI FRAMEWORK OK"
