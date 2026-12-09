# پاسخ تمرین‌های جلسه ۱۱۰

## آسان

### ۱
```ruby
class WeatherPlugin < Plugin
  def initialize
    super("weather", "Get weather information")
    @data = { "tehran" => { temp: 22, condition: "sunny" }, "london" => { temp: 15, condition: "cloudy" } }

    command(/weather\s+(?:in\s+)?(.+)/i) do |match, _ctx|
      city = match[1].downcase
      data = @data[city]
      data ? "#{city.capitalize}: #{data[:temp]}°C, #{data[:condition]}" : "No data for #{city}"
    end
  end
end
```

### ۲
```ruby
class TimePlugin < Plugin
  def initialize
    super("time", "Time and date information")

    command(/what time is it/i) do |_match, _ctx|
      Time.now.strftime("%H:%M:%S")
    end

    command(/what.*date/i) do |_match, _ctx|
      Time.now.strftime("%Y-%m-%d")
    end
  end
end
```

## متوسط

### ۳
```ruby
class TodoPlugin < Plugin
  def initialize
    super("todo", "Task management")
    @todos = []

    command(/add todo\s+(.+?)(?:\s+priority\s+(high|medium|low))?$/i) do |match, _ctx|
      task = match[1]
      priority = (match[2] || "medium").downcase
      @todos << { task: task, priority: priority, done: false }
      "Added: #{task} (#{priority})"
    end

    command(/list todos/i) do |_match, _ctx|
      @todos.map { |t| "#{t[:done] ? '✓' : '○'} #{t[:task]} [#{t[:priority]}]" }.join("\n")
    end
  end
end
```

### ۴
```ruby
class CommandHistory
  def initialize(limit = 100)
    @history = []
    @index = -1
    @limit = limit
  end

  def add(command)
    @history << command
    @history.shift if @history.length > @limit
    @index = @history.length
  end

  def up
    @index = [@index - 1, 0].max
    @history[@index]
  end

  def down
    @index = [@index + 1, @history.length - 1].min
    @history[@index]
  end
end
```

## سخت

### ۵
```ruby
class IntentParser
  INTENTS = {
    /remind|remember/ => :reminder,
    /calculate|math|\d+[\+\-\*\/]/ => :calculator,
    /note|remember this/ => :note,
    /weather/ => :weather,
    /time|date/ => :time
  }.freeze

  def parse(input)
    INTENTS.each do |pattern, intent|
      return { intent: intent, confidence: 0.8 } if input.match?(pattern)
    end
    { intent: :unknown, confidence: 0.0 }
  end
end
```

### ۶
```ruby
# Voice input requires audio library
# require 'ruby_aubio'
# Voice output requires TTS library
# system("say '#{text}'")  # macOS
# system("espeak '#{text}'")  # Linux
```
