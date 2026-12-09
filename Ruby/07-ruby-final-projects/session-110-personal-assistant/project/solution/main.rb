# پاسخ پروژه جلسه ۱۱۰ — Personal Assistant (Capstone)
require 'json'
require 'time'

puts "=== Personal Assistant Project ==="

# Expression Parser
class ExpressionParser
  def initialize(expr)
    @tokens = expr.scan(/\d+\.?\d*|[+\-*\/%()]/).map { |t| t.match?(/^\d/) ? t.to_f : t }
    @pos = 0
  end

  def parse
    parse_expression
  end

  private

  def peek = @tokens[@pos]
  def advance = @tokens[@pos].tap { @pos += 1 }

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
    when Numeric then token
    when "-" then -parse_factor
    when "("
      v = parse_expression
      advance # consume )
      v
    else
      raise "Unexpected: #{token}"
    end
  end
end

# Plugin Base
class Plugin
  attr_reader :name, :description

  def initialize(name, description)
    @name = name
    @description = description
    @commands = {}
  end

  def command(pattern, &handler)
    @commands[pattern] = handler
    self
  end

  def setup_commands; end

  def match?(input)
    @commands.keys.any? { |p| input.match?(p) }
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

# Calculator Plugin
class CalculatorPlugin < Plugin
  def initialize
    super("calculator", "Math expressions")

    command(/calculate\s+(.+)/i) do |match, _ctx|
      "Result: #{ExpressionParser.new(match[1]).parse}"
    rescue => e
      "Error: #{e.message}"
    end

    command(/^([\d(][\d\s+\-*\/%().]*)$/) do |match, _ctx|
      "= #{ExpressionParser.new(match[1]).parse}"
    rescue => e
      "Error: #{e.message}"
    end
  end
end

# Reminder Plugin
class ReminderPlugin < Plugin
  def initialize(path = "reminders.json")
    super("reminder", "Reminders")
    @path = path
    @reminders = load
  end

  def setup_commands
    command(/remind me to\s+(.+?)\s+in\s+(\d+)\s*(minute|hour|day)s?/i) do |match, _ctx|
      task = match[1]
      amount = match[2].to_i
      unit = match[3]
      seconds = { "minute" => 60, "hour" => 3600, "day" => 86400 }[unit] * amount
      due = Time.now + seconds
      @reminders << { id: rand(10000), task: task, due: due.iso8601, done: false }
      save
      "Reminder: '#{task}' at #{due.strftime('%H:%M')}"
    end

    command(/list reminders/i) do |_match, _ctx|
      pending = @reminders.reject { |r| r[:done] }
      pending.empty? ? "No reminders" : pending.map { |r| "- #{r[:task]} (#{Time.parse(r[:due]).strftime('%H:%M')})" }.join("\n")
    end
  end

  private

  def load
    File.exist?(@path) ? JSON.parse(File.read(@path), symbolize_names: true) : []
  rescue
    []
  end

  def save
    File.write(@path, JSON.pretty_generate(@reminders))
  end
end

# Note Plugin
class NotePlugin < Plugin
  def initialize(path = "notes.json")
    super("note", "Notes")
    @path = path
    @notes = load
  end

  def setup_commands
    command(/note\s+(.+?):\s*(.+)/im) do |match, _ctx|
      @notes << { id: rand(10000), title: match[1].strip, content: match[2].strip, created: Time.now.iso8601 }
      save
      "Note saved: '#{match[1].strip}'"
    end

    command(/search notes?\s+(.+)/i) do |match, _ctx|
      q = match[1].downcase
      results = @notes.select { |n| n[:title].downcase.include?(q) || n[:content].downcase.include?(q) }
      results.empty? ? "No notes found" : results.map { |n| "- #{n[:title]}: #{n[:content][0,40]}" }.join("\n")
    end
  end

  private

  def load
    File.exist?(@path) ? JSON.parse(File.read(@path), symbolize_names: true) : []
  rescue
    []
  end

  def save
    File.write(@path, JSON.pretty_generate(@notes))
  end
end

# Assistant
class Assistant
  attr_reader :plugins, :history

  def initialize
    @plugins = []
    @history = []
  end

  def add_plugin(plugin)
    @plugins << plugin
    plugin.setup_commands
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
    @plugins.map { |p| "  #{p.name}: #{p.description}" }.join("\n")
  end
end

# Demo
assistant = Assistant.new
assistant.add_plugin(CalculatorPlugin.new)
assistant.add_plugin(ReminderPlugin.new("reminders.json"))
assistant.add_plugin(NotePlugin.new("notes.json"))

puts assistant.help
puts ""
puts assistant.process("calculate 2 + 3 * 4")
puts assistant.process("(10 + 5) * 2")
puts assistant.process("note Shopping: buy milk")
puts assistant.process("remind me to call mom in 30 minutes")
puts assistant.process("list reminders")
puts assistant.process("search notes milk")

File.delete("reminders.json") if File.exist?("reminders.json")
File.delete("notes.json") if File.exist?("notes.json")

puts "\nPROJECT-COMPLETE"
