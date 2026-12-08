# پاسخ پروژه جلسه ۹۶ — Task Manager CLI
require 'json'
require 'fileutils'
require 'optparse'
require 'securerandom'
require 'time'
require 'tmpdir'

puts "=== Task Manager CLI Project ==="

# ─── Task Model ───
class Task
  PRIORITIES = %w[low medium high urgent].freeze
  STATUSES = %w[pending in_progress done cancelled].freeze

  attr_accessor :id, :title, :description, :priority, :status, :created_at, :completed_at, :tags

  def initialize(attrs = {})
    @id = attrs[:id] || SecureRandom.uuid
    @title = attrs[:title] || ""
    @description = attrs[:description] || ""
    @priority = attrs[:priority] || "medium"
    @status = attrs[:status] || "pending"
    @created_at = attrs[:created_at] || Time.now.iso8601
    @completed_at = attrs[:completed_at]
    @tags = attrs[:tags] || []
  end

  def valid?
    !title.empty? && PRIORITIES.include?(priority) && STATUSES.include?(status)
  end

  def done?
    status == "done"
  end

  def mark_done!
    self.status = "done"
    self.completed_at = Time.now.iso8601
  end

  def to_h
    {
      id: id, title: title, description: description,
      priority: priority, status: status,
      created_at: created_at, completed_at: completed_at,
      tags: tags
    }
  end

  def self.from_h(h)
    new(h.transform_keys(&:to_sym))
  end
end

# ─── Storage ───
class TaskStorage
  def initialize(path)
    @path = path
    @tasks = load
  end

  def load
    return [] unless File.exist?(@path)
    JSON.parse(File.read(@path)).map { |h| Task.from_h(h) }
  rescue JSON::ParserError
    []
  end

  def save
    # Atomic write: write to temp then rename
    temp = "#{@path}.tmp"
    File.write(temp, JSON.pretty_generate(@tasks.map(&:to_h)))
    FileUtils.mv(temp, @path)
  end

  def all = @tasks

  def find(id)
    @tasks.find { |t| t.id == id || t.id.start_with?(id) }
  end

  def add(task)
    @tasks << task
    save
    task
  end

  def remove(id)
    task = find(id)
    return nil unless task
    @tasks.delete(task)
    save
    task
  end

  def update(id)
    task = find(id)
    return nil unless task
    yield task
    save
    task
  end

  def by_status(status)
    @tasks.select { |t| t.status == status }
  end

  def stats
    {
      total: @tasks.length,
      pending: @tasks.count { |t| t.status == "pending" },
      in_progress: @tasks.count { |t| t.status == "in_progress" },
      done: @tasks.count { |t| t.status == "done" },
      cancelled: @tasks.count { |t| t.status == "cancelled" },
      by_priority: Task::PRIORITIES.map { |p| [p, @tasks.count { |t| t.priority == p }] }.to_h
    }
  end
end

# ─── CLI ───
class TaskCLI
  COLORS = {
    red: "\e[31m", green: "\e[32m", yellow: "\e[33m",
    blue: "\e[34m", cyan: "\e[36m", bold: "\e[1m",
    dim: "\e[2m", reset: "\e[0m"
  }.freeze

  def initialize(storage)
    @storage = storage
  end

  def run(args)
    command = args.shift
    case command
    when "add" then cmd_add(args)
    when "list" then cmd_list(args)
    when "done" then cmd_done(args)
    when "delete" then cmd_delete(args)
    when "stats" then cmd_stats
    when "show" then cmd_show(args)
    when "help", "--help", "-h" then puts usage
    else
      puts "Unknown command: #{command}"
      puts usage
      exit 1
    end
  end

  private

  def color(name, text)
    "#{COLORS[name]}#{text}#{COLORS[:reset]}"
  end

  def cmd_add(args)
    options = {}
    OptionParser.new do |opts|
      opts.on("-d", "--description DESC") { |d| options[:description] = d }
      opts.on("-p", "--priority PRIORITY", Task::PRIORITIES) { |p| options[:priority] = p }
      opts.on("-t", "--tags TAGS") { |t| options[:tags] = t.split(",") }
    end.parse!(args) rescue nil

    title = args.join(" ")
    if title.empty?
      puts color(:red, "Error: title is required")
      exit 1
    end

    task = Task.new(
      title: title,
      description: options[:description] || "",
      priority: options[:priority] || "medium",
      tags: options[:tags] || []
    )

    unless task.valid?
      puts color(:red, "Error: invalid task")
      exit 1
    end

    @storage.add(task)
    puts "#{color(:green, '✓')} Added: #{task.title}"
    puts "  #{color(:dim, "ID: #{task.id[0..7]}...")}"
  end

  def cmd_list(args)
    status_filter = args.find { |a| Task::STATUSES.include?(a) }
    tasks = status_filter ? @storage.by_status(status_filter) : @storage.all

    if tasks.empty?
      puts color(:dim, "No tasks found")
      return
    end

    puts color(:bold, "Tasks (#{tasks.length}):")
    puts "─" * 60
    tasks.each do |t|
      icon = t.done? ? color(:green, "✓") : color(:dim, "○")
      puts "  #{icon} [#{t.priority}] #{t.title} #{color(:dim, t.tags.map { |tag| "##{tag}" }.join(' '))}"
    end
  end

  def cmd_done(args)
    id = args.first
    unless id
      puts color(:red, "Error: task id required")
      exit 1
    end

    task = @storage.update(id) { |t| t.mark_done! }
    if task
      puts "#{color(:green, '✓')} Done: #{task.title}"
    else
      puts color(:red, "Task not found: #{id}")
      exit 1
    end
  end

  def cmd_delete(args)
    id = args.first
    unless id
      puts color(:red, "Error: task id required")
      exit 1
    end

    task = @storage.remove(id)
    if task
      puts "#{color(:yellow, '✗')} Deleted: #{task.title}"
    else
      puts color(:red, "Task not found: #{id}")
      exit 1
    end
  end

  def cmd_show(args)
    id = args.first
    task = @storage.find(id)
    unless task
      puts color(:red, "Task not found: #{id}")
      exit 1
    end

    puts color(:bold, "Task Details:")
    puts "  ID: #{task.id}"
    puts "  Title: #{task.title}"
    puts "  Description: #{task.description}"
    puts "  Priority: #{task.priority}"
    puts "  Status: #{task.status}"
    puts "  Created: #{task.created_at}"
    puts "  Completed: #{task.completed_at || 'N/A'}"
    puts "  Tags: #{task.tags.join(', ')}"
  end

  def cmd_stats
    stats = @storage.stats
    puts color(:bold, "Statistics:")
    puts "  Total: #{stats[:total]}"
    puts "  #{color(:green, 'Done')}: #{stats[:done]}"
    puts "  #{color(:yellow, 'In Progress')}: #{stats[:in_progress]}"
    puts "  #{color(:blue, 'Pending')}: #{stats[:pending]}"
    puts "  #{color(:red, 'Cancelled')}: #{stats[:cancelled]}"
    puts "\n  By Priority:"
    stats[:by_priority].each { |p, c| puts "    #{p}: #{c}" }
  end

  def usage
    <<~USAGE
      Task Manager CLI

      Usage: task_manager <command> [options]

      Commands:
        add <title>          Add task
        list [status]        List tasks
        done <id>            Mark done
        delete <id>          Delete task
        show <id>            Show details
        stats                Statistics
        help                 Show this help
    USAGE
  end
end

# ─── Demo ───
puts "\n=== Task Manager CLI Demo ==="

Dir.mktmpdir do |dir|
  storage = TaskStorage.new(File.join(dir, "tasks.json"))
  cli = TaskCLI.new(storage)

  puts "\n1. Add tasks:"
  cli.run(["add", "Write docs", "-p", "high", "-t", "docs"])
  cli.run(["add", "Fix login bug", "-p", "urgent"])
  cli.run(["add", "Review PR", "-p", "medium"])

  puts "\n2. List all:"
  cli.run(["list"])

  puts "\n3. Mark done:"
  cli.run(["done", storage.all.first.id[0..7]])

  puts "\n4. Stats:"
  cli.run(["stats"])

  puts "\n5. Delete:"
  cli.run(["delete", storage.all.last.id[0..7]])

  puts "\n6. Final:"
  cli.run(["list"])
end

puts "\nPROJECT-COMPLETE"
