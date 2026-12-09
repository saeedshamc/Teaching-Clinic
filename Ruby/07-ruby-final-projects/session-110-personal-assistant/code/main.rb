# جلسه ۱۱۰ — کد دمو: Personal Assistant (Capstone)
require 'json'
require 'time'

puts "=== Personal Assistant (Capstone) ==="

# ─── Expression Parser (Calculator) ───
class ExpressionParser
  def initialize(expr)
    @tokens = tokenize(expr)
    @pos = 0
  end

  def parse
    result = parse_expression
    raise "Unexpected token: #{@tokens[@pos]}" if @pos < @tokens.length
    result
  end

  private

  def tokenize(expr)
    expr.scan(/\d+\.?\d*|[+\-*\/%()]/).map do |t|
      t.match?(/^\d/) ? t.to_f : t
    end
  end

  def peek
    @tokens[@pos]
  end

  def advance
    @tokens[@pos].tap { @pos += 1 }
  end

  def parse_expression
    value = parse_term
    while %w[+ -].include?(peek)
      op = advance
      rhs = parse_term
      value = op == "+" ? value + rhs : value - rhs
    end
    value
  end

  def parse_term
    value = parse_factor
    while %w[* / %].include?(peek)
      op = advance
      rhs = parse_factor
      value = case op
              when "*" then value * rhs
              when "/" then value / rhs
              when "%" then value % rhs
              end
    end
    value
  end

  def parse_factor
    token = advance
    case token
    when Numeric
      token
    when "-"
      -parse_factor
    when "("
      value = parse_expression
      raise "Expected )" unless advance == ")"
      value
    else
      raise "Unexpected token: #{token}"
    end
  end
end

# ─── Plugin Base ───
class Plugin
  attr_reader :name, :description, :commands

  def initialize(name, description)
    @name = name
    @description = description
    @commands = {}
  end

  def command(pattern, &handler)
    @commands[pattern] = handler
    self
  end

  def match?(input)
    @commands.keys.any? { |pattern| input.match?(pattern) }
  end

  def execute(input, context)
    @commands.each do |pattern, handler|
      match = input.match(pattern)
      next unless match
      return handler.call(match, context)
    end
    nil
  end
end

# ─── Calculator Plugin ───
class CalculatorPlugin < Plugin
  def initialize
    super("calculator", "Evaluate math expressions")

    command(/calculate\s+(.+)/i) do |match, _ctx|
      expr = match[1].strip
      result = ExpressionParser.new(expr).parse
      "Result: #{result}"
    rescue => e
      "Error: #{e.message}"
    end

    command(/^([\d(][\d\s+\-*\/%().]*)$/) do |match, _ctx|
      expr = match[1].strip
      result = ExpressionParser.new(expr).parse
      "= #{result}"
    rescue => e
      "Error: #{e.message}"
    end
  end
end

# ─── Reminder Plugin ───
class ReminderPlugin < Plugin
  def initialize(storage_path = "reminders.json")
    super("reminder", "Set and list reminders")
    @storage_path = storage_path
    @reminders = load_reminders
  end

  def command(pattern, &handler)
    super
  end

  def setup_commands
    command(/remind me to\s+(.+?)\s+in\s+(\d+)\s*(minute|hour|day|week)s?/i) do |match, _ctx|
      task = match[1]
      amount = match[2].to_i
      unit = match[3].downcase
      seconds = case unit
                when "minute" then amount * 60
                when "hour" then amount * 3600
                when "day" then amount * 86400
                when "week" then amount * 604800
                end
      due = Time.now + seconds
      reminder = { id: rand(10000), task: task, due: due.iso8601, done: false }
      @reminders << reminder
      save_reminders
      "Reminder set: '#{task}' due at #{due.strftime('%Y-%m-%d %H:%M')}"
    end

    command(/remind me to\s+(.+?)\s+at\s+(\d{1,2}):(\d{2})/i) do |match, _ctx|
      task = match[1]
      hour = match[2].to_i
      min = match[3].to_i
      due = Time.now
      due = due.change(hour: hour, min: min) rescue Time.new(due.year, due.month, due.day, hour, min)
      due += 86400 if due < Time.now
      reminder = { id: rand(10000), task: task, due: due.iso8601, done: false }
      @reminders << reminder
      save_reminders
      "Reminder set: '#{task}' due at #{due.strftime('%Y-%m-%d %H:%M')}"
    end

    command(/list reminders/i) do |_match, _ctx|
      pending = @reminders.reject { |r| r[:done] }
      if pending.empty?
        "No pending reminders"
      else
        pending.map { |r| "- #{r[:task]} (due #{Time.parse(r[:due]).strftime('%H:%M')})" }.join("\n")
      end
    end

    command(/done reminder\s+(\d+)/i) do |match, _ctx|
      id = match[1].to_i
      reminder = @reminders.find { |r| r[:id] == id }
      if reminder
        reminder[:done] = true
        save_reminders
        "Reminder #{id} marked as done"
      else
        "Reminder #{id} not found"
      end
    end

    command(/clear reminders/i) do |_match, _ctx|
      @reminders.clear
      save_reminders
      "All reminders cleared"
    end
  end

  def check_due
    now = Time.now
    due = @reminders.select { |r| !r[:done] && Time.parse(r[:due]) <= now }
    due.each do |r|
      r[:done] = true
      puts "⏰ Reminder: #{r[:task]}"
    end
    save_reminders if due.any?
    due
  end

  private

  def load_reminders
    return [] unless File.exist?(@storage_path)
    JSON.parse(File.read(@storage_path), symbolize_names: true)
  rescue
    []
  end

  def save_reminders
    File.write(@storage_path, JSON.pretty_generate(@reminders))
  end
end

# ─── Note Plugin ───
class NotePlugin < Plugin
  def initialize(storage_path = "notes.json")
    super("note", "Save and search notes")
    @storage_path = storage_path
    @notes = load_notes
  end

  def setup_commands
    command(/note\s+(.+?):\s*(.+)/im) do |match, _ctx|
      title = match[1].strip
      content = match[2].strip
      note = { id: rand(10000), title: title, content: content, created: Time.now.iso8601 }
      @notes << note
      save_notes
      "Note saved: '#{title}'"
    end

    command(/^notes?$/i) do |_match, _ctx|
      if @notes.empty?
        "No notes"
      else
        @notes.map { |n| "- #{n[:title]} (#{n[:created][0,10]})" }.join("\n")
      end
    end

    command(/^search notes?\s+(.+)$/i) do |match, _ctx|
      query = match[1].downcase
      results = @notes.select { |n| n[:title].downcase.include?(query) || n[:content].downcase.include?(query) }
      if results.empty?
        "No notes found for '#{query}'"
      else
        results.map { |n| "- #{n[:title]}: #{n[:content][0,50]}..." }.join("\n")
      end
    end

    command(/^delete note\s+(\d+)$/i) do |match, _ctx|
      id = match[1].to_i
      before = @notes.length
      @notes.reject! { |n| n[:id] == id }
      save_notes
      @notes.length < before ? "Note #{id} deleted" : "Note #{id} not found"
    end
  end

  private

  def load_notes
    return [] unless File.exist?(@storage_path)
    JSON.parse(File.read(@storage_path), symbolize_names: true)
  rescue
    []
  end

  def save_notes
    File.write(@storage_path, JSON.pretty_generate(@notes))
  end
end

# ─── Assistant ───
class Assistant
  attr_reader :plugins, :history

  def initialize
    @plugins = []
    @history = []
  end

  def add_plugin(plugin)
    @plugins << plugin
    plugin.setup_commands if plugin.respond_to?(:setup_commands)
    plugin
  end

  def process(input)
    @history << { input: input, time: Time.now }

    @plugins.each do |plugin|
      next unless plugin.match?(input)
      result = plugin.execute(input, self)
      return result if result
    end

    "I don't understand: #{input}"
  end

  def help
    lines = ["Available commands:"]
    @plugins.each do |plugin|
      lines << "  #{plugin.name}: #{plugin.description}"
    end
    lines.join("\n")
  end

  def commands
    @plugins.flat_map(&:commands).keys
  end
end

# ─── Demo ───
puts "\n--- Initializing assistant ---"
assistant = Assistant.new

assistant.add_plugin(CalculatorPlugin.new)
assistant.add_plugin(ReminderPlugin.new("reminders.json"))
assistant.add_plugin(NotePlugin.new("notes.json"))

puts "\n--- Help ---"
puts assistant.help

puts "\n--- Calculator ---"
puts assistant.process("calculate 2 + 3 * 4")
puts assistant.process("(10 + 5) * 2")
puts assistant.process("100 / 4")

puts "\n--- Notes ---"
puts assistant.process("note Shopping: buy milk and eggs")
puts assistant.process("note Work: finish report by Friday")
puts assistant.process("notes")
puts assistant.process("search notes milk")

puts "\n--- Reminders ---"
puts assistant.process("remind me to call mom in 30 minutes")
puts assistant.process("remind me to meeting at 14:30")
puts assistant.process("list reminders")

puts "\n--- History ---"
assistant.history.last(5).each do |h|
  puts "  #{h[:time].strftime('%H:%M:%S')} - #{h[:input]}"
end

# Cleanup demo files
File.delete("reminders.json") if File.exist?("reminders.json")
File.delete("notes.json") if File.exist?("notes.json")

puts "\nPERSONAL ASSISTANT OK"
