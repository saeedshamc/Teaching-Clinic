# پروژهٔ جلسه ۲۰ — Task Manager CLI Solution
puts "=== Task Manager CLI ==="

require 'json'
require 'date'
require 'securerandom'
require 'time'

# Task class
class Task
  attr_accessor :id, :title, :description, :priority, :due_date, :completed, :created_at

  PRIORITIES = %w[low medium high urgent].freeze

  def initialize(attrs = {})
    @id = attrs[:id] || SecureRandom.hex(4)
    @title = attrs[:title]
    @description = attrs[:description] || ""
    @priority = attrs[:priority] || "medium"
    @due_date = attrs[:due_date]
    @completed = attrs[:completed] || false
    @created_at = attrs[:created_at] || Time.now
  end

  def validate!
    raise ArgumentError, "Title is required" if @title.nil? || @title.empty?
    raise ArgumentError, "Invalid priority" unless PRIORITIES.include?(@priority)
    raise ArgumentError, "Invalid due date" if @due_date && !@due_date.is_a?(Date)
  end

  def complete!
    @completed = true
  end

  def overdue?
    @due_date && @due_date < Date.today && !@completed
  end

  def to_h
    {
      id: @id,
      title: @title,
      description: @description,
      priority: @priority,
      due_date: @due_date&.to_s,
      completed: @completed,
      created_at: @created_at.iso8601
    }
  end

  def self.from_h(hash)
    new(
      id: hash[:id],
      title: hash[:title],
      description: hash[:description],
      priority: hash[:priority],
      due_date: hash[:due_date] ? Date.parse(hash[:due_date]) : nil,
      completed: hash[:completed],
      created_at: Time.parse(hash[:created_at])
    )
  end
end

# Task Manager class
class TaskManager
  def initialize(filename = "tasks.json")
    @filename = filename
    @tasks = load_tasks
  end

  def load_tasks
    return [] unless File.exist?(@filename)
    data = JSON.parse(File.read(@filename), symbolize_names: true)
    data.map { |h| Task.from_h(h) }
  rescue JSON::ParserError => e
    puts "Error loading tasks: #{e.message}"
    []
  end

  def save_tasks
    File.write(@filename, JSON.pretty_generate(@tasks.map(&:to_h)))
  end

  def add(title:, description: "", priority: "medium", due_date: nil)
    task = Task.new(title: title, description: description, priority: priority, due_date: due_date)
    task.validate!
    @tasks << task
    save_tasks
    puts "Task added: #{task.title}"
    task
  rescue ArgumentError => e
    puts "Error: #{e.message}"
    nil
  end

  def list(filter: nil, sort_by: :priority)
    tasks = @tasks.dup
    tasks = tasks.select { |t| t.title.downcase.include?(filter.downcase) } if filter

    case sort_by
    when :priority
      priority_order = { "urgent" => 0, "high" => 1, "medium" => 2, "low" => 3 }
      tasks.sort_by { |t| priority_order[t.priority] }
    when :due_date
      tasks.sort_by { |t| t.due_date || Date.new(9999, 12, 31) }
    when :created
      tasks.sort_by(&:created_at)
    else
      tasks
    end
  end

  def complete(id)
    task = @tasks.find { |t| t.id == id }
    if task
      task.complete!
      save_tasks
      puts "Task completed: #{task.title}"
    else
      puts "Task not found: #{id}"
    end
  end

  def delete(id)
    task = @tasks.find { |t| t.id == id }
    if task
      @tasks.delete(task)
      save_tasks
      puts "Task deleted: #{task.title}"
    else
      puts "Task not found: #{id}"
    end
  end

  def search(query)
    @tasks.select { |t| t.title.downcase.include?(query.downcase) || t.description.downcase.include?(query.downcase) }
  end

  def stats
    total = @tasks.size
    completed = @tasks.count(&:completed)
    pending = total - completed
    overdue = @tasks.count(&:overdue?)
    by_priority = @tasks.group_by(&:priority).transform_values(&:size)

    puts "=== Task Stats ==="
    puts "Total: #{total}"
    puts "Completed: #{completed}"
    puts "Pending: #{pending}"
    puts "Overdue: #{overdue}"
    puts "By priority: #{by_priority.inspect}"
  end
end

# Demo
manager = TaskManager.new

puts "Adding tasks..."
manager.add(title: "Buy groceries", priority: "high", due_date: Date.today + 1)
manager.add(title: "Write report", priority: "urgent", due_date: Date.today)
manager.add(title: "Call mom", priority: "low")
manager.add(title: "Fix bug", priority: "high", description: "Critical bug in login")

puts "\nListing all tasks (sorted by priority):"
manager.list.each_with_index do |task, i|
  status = task.completed ? "✓" : "○"
  overdue = task.overdue? ? " [OVERDUE]" : ""
  puts "  #{i + 1}. #{status} #{task.title} (#{task.priority})#{overdue}"
end

puts "\nSearching 'bug':"
manager.search("bug").each { |t| puts "  #{t.title}" }

puts "\nCompleting first task..."
first_task = manager.list.first
manager.complete(first_task.id)

puts "\nStats:"
manager.stats

# Cleanup
File.delete("tasks.json") if File.exist?("tasks.json")

puts "\nPROJECT-COMPLETE"
