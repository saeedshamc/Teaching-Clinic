# پاسخ تمرین‌های جلسه ۱۰۷

## آسان

### ۱
```ruby
class TextArea < Widget
  attr_accessor :lines, :cursor_row, :cursor_col

  def initialize(x, y, width, height)
    super(x, y, width, height)
    @lines = [""]
    @cursor_row = 0
    @cursor_col = 0
  end

  def render_self(screen)
    @lines.each_with_index do |line, i|
      screen.put(@y + i, @x, line) if i < @height
    end
  end

  def handle_key(key)
    case key
    when :enter, :return
      @lines[@cursor_row] = @lines[@cursor_row][0...@cursor_col] +
                           @lines[@cursor_row][@cursor_col..]
      @lines.insert(@cursor_row + 1, @lines[@cursor_row][@cursor_col..])
      @lines[@cursor_row] = @lines[@cursor_row][0...@cursor_col]
      @cursor_row += 1
      @cursor_col = 0
    when :backspace
      if @cursor_col > 0
        @lines[@cursor_row] = @lines[@cursor_row][0...@cursor_col-1] +
                             @lines[@cursor_row][@cursor_col..]
        @cursor_col -= 1
      elsif @cursor_row > 0
        @cursor_col = @lines[@cursor_row-1].length
        @lines[@cursor_row-1] += @lines[@cursor_row]
        @lines.delete_at(@cursor_row)
        @cursor_row -= 1
      end
    when String
      @lines[@cursor_row] = @lines[@cursor_row][0...@cursor_col] + key +
                           @lines[@cursor_row][@cursor_col..]
      @cursor_col += 1
    end
    true
  end
end
```

### ۲
```ruby
class Checkbox < Widget
  attr_accessor :checked, :label

  def initialize(x, y, label)
    super(x, y, label.length + 4, 1)
    @label = label
    @checked = false
  end

  def render_self(screen)
    box = @checked ? "[x]" : "[ ]"
    screen.put(@y, @x, "#{box} #{@label}")
  end

  def handle_key(key)
    if key == " "
      @checked = !@checked
      true
    else
      false
    end
  end
end
```

## متوسط

### ۳
```ruby
class VBox < Widget
  def initialize(x, y, width, spacing = 1)
    super(x, y, width, 0)
    @spacing = spacing
    @children = []
  end

  def add_child(child)
    child.x = @x
    child.width = @width
    child.y = @y + @height + @spacing
    super(child)
    @height += child.height + @spacing
    child
  end
end
```

### ۴
```ruby
def handle_key(key)
  if key == :tab
    idx = @widgets.index(@focused_widget)
    @focused_widget = @widgets[(idx + 1) % @widgets.length]
    return true
  end
  @focused_widget&.handle_key(key)
end
```

## سخت

### ۵
```ruby
class ScrollableContainer < Widget
  attr_accessor :scroll_offset

  def initialize(x, y, width, height)
    super(x, y, width, height)
    @scroll_offset = 0
    @content_height = 0
  end

  def render_self(screen)
    @children.each do |child|
      visible_y = child.y - @scroll_offset
      next if visible_y < @y || visible_y >= @y + @height
      child.render(screen)
    end
  end

  def handle_key(key)
    case key
    when :up then @scroll_offset = [@scroll_offset - 1, 0].max
    when :down then @scroll_offset += 1
    end
    true
  end
end
```

### ۶
```ruby
# Mouse support requires terminal mouse mode
# Enable with: print "\e[?1000h\e[?1002h\e[?1006h"
# Parse escape sequences for mouse events
```
