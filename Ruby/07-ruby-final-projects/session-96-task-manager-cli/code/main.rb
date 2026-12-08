# جلسه ۹۶ — کد دمو: Task Manager
require 'json'
require 'fileutils'
require 'optparse'
require 'tmpdir'
require 'securerandom'
require 'time'

puts "=== Task Manager Demo ==="

# ANSI colors
module Colors
  RED = "\e[31m"
  GREEN = "\e[32m"
  YELLOW = "\e[33m"
  BLUE = "\e[34m"
  CYAN = "\e[36m"
  MAGENTA = "\e[35m"
  BOLD = "\e[1m"
  DIM = "\e[2m"
  RESET = "\e[0m"

  def self.red(t) = "#{RED}#{t}#{RESET}"
  def self.green(t) = "#{GREEN}#{t}#{RESET}"
  def self.yellow(t) = "#{YELLOW}#{t}#{RESET}"
  def self.blue(t) = "#{BLUE}#{t}#{RESET}"
  def self.cyan(t) = "#{CYAN}#{t}#{RESET}"
  def self.magenta(t) = "#{MAGENTA}#{t}#{RESET}"
  def self.bold(t) = "#{BOLD}#{t}#{RESET}"
  def self.dim(t) = "#{DIM}#{t}#{RESET}"
end

# Task model
class Task
  PRIORITIES = %w[low medium high urgent].freeze
  STATUSES = %w[pending in_progress done cancelled].freeze

  attr_accessor :id, :title, :description, :priority, :status, :created_at, :completed_at, :tags

  def initialize(attrs = {})
    @id = attrs[:id] || SecureRandom.uuid rescue rand(100000).to_s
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

  def to_s
    status_icon = case status
                  when "done" then Colors.green("✓")
                  when "in_progress" then Colors.yellow("◐")
                  when "cancelled" then Colors.red("✗")
                  else Colors.dim("○")
                  end

    priority_color = case priority
                     when "urgent" then Colors.red(priority.upcase)
                     when "high" then Colors.yellow(priority.upcase)
                     when "medium" then Colors.blue(priority.upcase)
                     else Colors.dim(priority.upcase)
                     end

    "#{status_icon} [#{priority_color}] #{Colors.bold(title)}" \
    "#{description.empty? ? '' : Colors.dim(" — #{description}")}" \
    " #{Colors.dim(tags.map { |t| "##{t}" }.join(' '))}"
  end
end

# Storage
class TaskStorage
  def initialize(path = "tasks.json")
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
    File.write(@path, JSON.pretty_generate(@tasks.map(&:to_h)))
  end

  def all
    @tasks
  end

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

# CLI
class TaskCLI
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
    else
      puts usage
      exit 1
    end
  end

  private

  def cmd_add(args)
    options = {}
    OptionParser.new do |opts|
      opts.on("-d", "--description DESC", "Description") { |d| options[:description] = d }
      opts.on("-p", "--priority PRIORITY", Task::PRIORITIES, "Priority") { |p| options[:priority] = p }
      opts.on("-t", "--tags TAGS", "Comma-separated tags") { |t| options[:tags] = t.split(",") }
    end.parse!(args) rescue nil

    title = args.join(" ")
    if title.empty?
      puts Colors.red("Error: title is required")
      exit 1
    end

    task = Task.new(
      title: title,
      description: options[:description] || "",
      priority: options[:priority] || "medium",
      tags: options[:tags] || []
    )

    unless task.valid?
      puts Colors.red("Error: invalid task")
      exit 1
    end

    @storage.add(task)
    puts Colors.green("✓ Added: #{task.title}")
    puts Colors.dim("  ID: #{task.id[0..7]}...")
  end

  def cmd_list(args)
    status_filter = nil
    args.each do |arg|
      status_filter = arg if Task::STATUSES.include?(arg)
    end

    tasks = status_filter ? @storage.by_status(status_filter) : @storage.all

    if tasks.empty?
      puts Colors.dim("No tasks found#{status_filter ? " with status '#{status_filter}'" : ''}")
      return
    end

    puts Colors.bold("Tasks (#{tasks.length}):")
    puts "─" * 60
    tasks.each { |t| puts "  #{t}" }
  end

  def cmd_done(args)
    id = args.first
    unless id
      puts Colors.red("Error: task id required")
      exit 1
    end

    task = @storage.update(id) do |t|
      t.mark_done!
    end

    if task
      puts Colors.green("✓ Marked done: #{task.title}")
    else
      puts Colors.red("Task not found: #{id}")
      exit 1
    end
  end

  def cmd_delete(args)
    id = args.first
    unless id
      puts Colors.red("Error: task id required")
      exit 1
    end

    task = @storage.remove(id)
    if task
      puts Colors.yellow("Deleted: #{task.title}")
    else
      puts Colors.red("Task not found: #{id}")
      exit 1
    end
  end

  def cmd_show(args)
    id = args.first
    task = @storage.find(id)
    unless task
      puts Colors.red("Task not found: #{id}")
      exit 1
    end

    puts Colors.bold("Task Details:")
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
    puts Colors.bold("Task Statistics:")
    puts "─" * 40
    puts "  Total: #{stats[:total]}"
    puts "  #{Colors.green('Done')}: #{stats[:done]}"
    puts "  #{Colors.yellow('In Progress')}: #{stats[:in_progress]}"
    puts "  #{Colors.blue('Pending')}: #{stats[:pending]}"
    puts "  #{Colors.red('Cancelled')}: #{stats[:cancelled]}"
    puts "\n  By Priority:"
    stats[:by_priority].each do |priority, count|
      puts "    #{priority}: #{count}"
    end
  end

  def usage
    <<~USAGE
      Task Manager CLI

      Usage: task_manager <command> [options]

      Commands:
        add <title>          Add a new task
        list [status]        List tasks (filter by status)
        done <id>            Mark task as done
        delete <id>          Delete a task
        show <id>            Show task details
        stats                Show statistics

      Options for add:
        -d, --description    Task description
        -p, --priority       Priority (low, medium, high, urgent)
        -t, --tags           Comma-separated tags
    USAGE
  end
end

# Demo
puts "\n--- Running demo commands ---"
Dir.mktmpdir do |dir|
  storage = TaskStorage.new(File.join(dir, "tasks.json"))
  cli = TaskCLI.new(storage)

  puts "\n1. Add tasks:"
  cli.run(["add", "Write documentation", "-p", "high", "-t", "docs,urgent"])
  cli.run(["add", "Fix bug in login", "-p", "urgent"])
  cli.run(["add", "Review PR", "-p", "medium"])

  puts "\n2. List all:"
  cli.run(["list"])

  puts "\n3. Mark first as done:"
  first_id = storage.all.first.id[0..7]
  cli.run(["done", first_id])

  puts "\n4. List pending:"
  cli.run(["list", "pending"])

  puts "\n5. Stats:"
  cli.run(["stats"])

  puts "\n6. Show task:"
  cli.run(["show", first_id])

  puts "\n7. Delete task:"
  cli.run(["delete", storage.all.last.id[0..7]])

  puts "\n8. Final list:"
  cli.run(["list"])
end

puts "\nTASK MANAGER DEMO OK"
