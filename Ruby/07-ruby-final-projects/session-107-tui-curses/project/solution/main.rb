# پاسخ پروژه جلسه ۱۰۷ — TUI Framework
require 'io/console'

puts "=== TUI Framework Project ==="

# ANSI module
module ANSI
  RESET = "\e[0m"
  CLEAR = "\e[2J\e[H"
  HIDE_CURSOR = "\e[?25l"
  SHOW_CURSOR = "\e[?25h"

  COLORS = { black: 30, red: 31, green: 32, yellow: 33, blue: 34, magenta: 35, cyan: 36, white: 37 }.freeze
  BG_COLORS = { black: 40, red: 41, green: 42, yellow: 43, blue: 44, magenta: 45, cyan: 46, white: 47 }.freeze

  def self.color(text, fg: nil, bg: nil, bold: false, reverse: false)
    codes = []
    codes << 1 if bold
    codes << 7 if reverse
    codes << COLORS[fg] if fg
    codes << BG_COLORS[bg] if bg
    return text if codes.empty?
    "\e[#{codes.join(';')}m#{text}#{RESET}"
  end

  def self.cursor(row, col) "\e[#{row};#{col}H" end
end

# Screen
class Screen
  attr_reader :width, :height

  def initialize(width = 80, height = 24)
    @width = width
    @height = height
    @buffer = Array.new(height) { Array.new(width, " ") }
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

  def box(row, col, width, height, title: nil)
    put(row, col, "┌" + "─" * (width - 2) + "┐")
    put(row + height - 1, col, "└" + "─" * (width - 2) + "┘")
    (1...height - 1).each do |r|
      put(row + r, col, "│")
      put(row + r, col + width - 1, "│")
    end
    put(row, col + 2, " #{title} ") if title
    self
  end

  def render
    ANSI::CLEAR + @buffer.map { |row| row.join.rstrip }.join("\n")
  end
end

# Widget base
class Widget
  attr_accessor :x, :y, :width, :height, :visible, :focused

  def initialize(x = 0, y = 0, width = 10, height = 1)
    @x, @y, @width, @height = x, y, width, height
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

  def render_self(screen); end
  def handle_key(key); false; end
  def add_child(child); @children << child; child; end
end

# Widgets
class Label < Widget
  def initialize(x, y, text, width = text.length, **style)
    super(x, y, width, 1)
    @text = text
  end

  def render_self(screen)
    screen.put(@y, @x, @text)
  end
end

class Button < Widget
  attr_accessor :label, :on_click

  def initialize(x, y, label, &block)
    super(x, y, label.length + 4, 1)
    @label = label
    @on_click = block
  end

  def render_self(screen)
    text = "[ #{@label} ]"
    screen.put(@y, @x, @focused ? ANSI.color(text, reverse: true) : text)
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

class Input < Widget
  attr_accessor :value, :placeholder

  def initialize(x, y, width = 20, placeholder: "")
    super(x, y, width, 1)
    @value = ""
    @placeholder = placeholder
    @cursor_pos = 0
  end

  def render_self(screen)
    display = @value.empty? ? @placeholder : @value
    screen.put(@y, @x, "#{display[0, @width - 2]}|")
  end

  def handle_key(key)
    case key
    when :backspace, :delete
      if @cursor_pos > 0
        @value = @value[0...@cursor_pos - 1] + @value[@cursor_pos..]
        @cursor_pos -= 1
      end
    when :left then @cursor_pos = [@cursor_pos - 1, 0].max
    when :right then @cursor_pos = [@cursor_pos + 1, @value.length].min
    when String
      @value = @value[0...@cursor_pos] + key + @value[@cursor_pos..]
      @cursor_pos += 1
    end
    true
  end
end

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
      screen.put(@y + i, @x, i == @selected_index ? "> #{item}" : "  #{item}")
    end
  end

  def handle_key(key)
    case key
    when :up then @selected_index = [@selected_index - 1, 0].max
    when :down then @selected_index = [@selected_index + 1, @items.length - 1].min
    when :enter, :return then @on_select&.call(@items[@selected_index])
    end
    true
  end
end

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
      seq = STDIN.getch
      if seq == "["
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
    when "\r", "\n" then :enter
    when "\x7F", "\b" then :backspace
    else char
    end
  rescue IOError
    nil
  end
end

# Demo
puts "=== TUI Framework Project ==="
puts "Non-interactive demo mode"

screen = Screen.new(60, 20)
screen.box(2, 5, 50, 14, title: "TUI Project")

Label.new(8, 4, "Welcome to TUI Framework", fg: :cyan, bold: true).render(screen)
Button.new(8, 6, "Click Me") { puts "Clicked!" }.render(screen)
Input.new(8, 8, 30, placeholder: "Type here...").render(screen)
List.new(8, 10, 40, 3, items: ["Option A", "Option B", "Option C"]).render(screen)
ProgressBar.new(8, 14, 30).tap { |p| p.value = 75 }.render(screen)

puts "\n" + screen.render
puts "\nPROJECT-COMPLETE"
