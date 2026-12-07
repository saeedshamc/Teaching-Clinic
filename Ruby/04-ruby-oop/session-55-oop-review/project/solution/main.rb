# پروژهٔ جلسه ۵۵ — Task Management Solution
puts "=== Task Management System ==="

# Mixins
module Identifiable
  @@counter = 0
  def id
    @id ||= "#{self.class.name}_#{@@counter += 1}"
  end
end

module Timestampable
  def created_at
    @created_at ||= Time.now
  end
end

module Loggable
  def log(message)
    puts "  [#{self.class}] #{message}"
  end
end

module Taggable
  def tags
    @tags ||= []
  end
  def add_tag(tag)
    tags << tag unless tags.include?(tag)
  end
end

# Base entity
class Entity
  include Identifiable
  include Timestampable
  include Loggable
  def initialize
    log "Initialized"
  end
end

# Task hierarchy
class Task < Entity
  include Comparable
  include Taggable

  PRIORITIES = {low: 1, medium: 2, high: 3, urgent: 4}

  attr_reader :title, :description, :priority, :assignee, :status

  def initialize(title, description = "", priority = :medium)
    @title = title
    @description = description
    @priority = priority
    @status = :pending
    @assignee = nil
    super()
  end

  def <=>(other)
    PRIORITIES[priority] <=> PRIORITIES[other.priority]
  end

  def assign_to(user)
    @assignee = user
    log "Assigned to #{user.name}"
  end

  def start
    @status = :in_progress
    log "Started"
  end

  def complete
    @status = :completed
    log "Completed"
  end

  def pending?
    @status == :pending
  end

  def in_progress?
    @status == :in_progress
  end

  def completed?
    @status == :completed
  end
end

class BugTask < Task
  attr_reader :severity, :reproduction_steps

  def initialize(title, severity, reproduction_steps)
    super(title, "Bug report", :high)
    @severity = severity
    @reproduction_steps = reproduction_steps
    add_tag("bug")
  end
end

class FeatureTask < Task
  attr_reader :story_points, :acceptance_criteria

  def initialize(title, story_points, acceptance_criteria)
    super(title, "Feature request", :medium)
    @story_points = story_points
    @acceptance_criteria = acceptance_criteria
    add_tag("feature")
  end
end

# User
class User < Entity
  attr_reader :name, :email, :tasks

  def initialize(name, email)
    @name = name
    @email = email
    @tasks = []
    super()
  end

  def assign_task(task)
    task.assign_to(self)
    @tasks << task
  end

  def pending_tasks
    @tasks.select(&:pending?)
  end

  def completed_tasks
    @tasks.select(&:completed?)
  end
end

# Project
class Project < Entity
  include Enumerable
  include Taggable

  attr_reader :name, :description, :tasks, :members

  def initialize(name, description = "")
    @name = name
    @description = description
    @tasks = []
    @members = []
    super()
  end

  def each(&block)
    @tasks.each(&block)
  end

  def add_task(task)
    @tasks << task
  end

  def add_member(user)
    @members << user
  end

  def pending_tasks
    @tasks.select(&:pending?)
  end

  def completed_tasks
    @tasks.select(&:completed?)
  end

  def progress
    return 0 if @tasks.empty?
    (@tasks.count(&:completed?) * 100.0 / @tasks.size).round(1)
  end
end

# Task factory
class TaskFactory
  def self.create(type, title, **options)
    case type
    when :bug then BugTask.new(title, options[:severity], options[:reproduction_steps])
    when :feature then FeatureTask.new(title, options[:story_points], options[:acceptance_criteria])
    else Task.new(title, options[:description], options[:priority])
    end
  end
end

# Notification decorator
class NotificationDecorator
  def initialize(user)
    @user = user
  end

  def notify_task_assigned(task)
    puts "  [NOTIFY] #{@user.name}: Task '#{task.title}' assigned to you"
  end

  def notify_task_completed(task)
    puts "  [NOTIFY] #{@user.name}: Task '#{task.title}' completed"
  end
end

# Create project
puts "Creating project..."
project = Project.new("Ruby Learning App", "A web app for learning Ruby")
project.add_tag("ruby")
project.add_tag("education")

# Create users
alice = User.new("Alice", "alice@example.com")
bob = User.new("Bob", "bob@example.com")

project.add_member(alice)
project.add_member(bob)

# Create tasks
puts "\nCreating tasks..."
bug1 = TaskFactory.create(:bug, "Login button not working", severity: :critical, reproduction_steps: "1. Go to login 2. Click button")
feature1 = TaskFactory.create(:feature, "User dashboard", story_points: 5, acceptance_criteria: "Dashboard shows user stats")
task1 = TaskFactory.create(:task, "Write documentation", description: "API docs", priority: :low)

project.add_task(bug1)
project.add_task(feature1)
project.add_task(task1)

# Assign tasks
alice.assign_task(bug1)
bob.assign_task(feature1)
alice.assign_task(task1)

# Complete some tasks
bug1.start
bug1.complete
feature1.start

# Display
puts "\nProject: #{project.name}"
puts "Tags: #{project.tags.join(", ")}"
puts "Progress: #{project.progress}%"

puts "\nTasks:"
project.each do |task|
  assignee = task.assignee ? task.assignee.name : "Unassigned"
  puts "  [#{task.status}] #{task.title} (#{task.priority}) - #{assignee}"
  puts "    Tags: #{task.tags.join(", ")}" unless task.tags.empty?
end

puts "\nSorted tasks by priority:"
project.sort.each { |t| puts "  #{t.title} (#{t.priority})" }

puts "\nUsers:"
project.members.each do |user|
  puts "  #{user.name} <#{user.email}>"
  puts "    Tasks: #{user.tasks.size}"
  puts "    Pending: #{user.pending_tasks.size}"
  puts "    Completed: #{user.completed_tasks.size}"
end

puts "\nNotifications:"
notify_alice = NotificationDecorator.new(alice)
notify_bob = NotificationDecorator.new(bob)
notify_alice.notify_task_assigned(bug1)
notify_bob.notify_task_completed(feature1)

puts "\nSESSION55-OK"
