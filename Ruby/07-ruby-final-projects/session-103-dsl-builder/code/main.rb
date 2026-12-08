# جلسه ۱۰۳ — کد دمو: DSL Builder
puts "=== DSL Builder Demo ==="

# ۱. Query Builder DSL
class QueryBuilder
  def initialize(table)
    @table = table
    @conditions = []
    @order = nil
    @limit = nil
    @offset = nil
    @select = nil
  end

  def where(condition)
    @conditions << condition
    self
  end

  def order(field, direction = :asc)
    @order = { field: field, direction: direction }
    self
  end

  def limit(n)
    @limit = n
    self
  end

  def offset(n)
    @offset = n
    self
  end

  def select(*fields)
    @select = fields
    self
  end

  def to_sql
    sql = "SELECT #{@select ? @select.join(', ') : '*'} FROM #{@table}"
    sql += " WHERE #{@conditions.join(' AND ')}" unless @conditions.empty?
    sql += " ORDER BY #{@order[:field]} #{@order[:direction]}" if @order
    sql += " LIMIT #{@limit}" if @limit
    sql += " OFFSET #{@offset}" if @offset
    sql
  end
end

# Usage
puts "--- Query Builder ---"
query = QueryBuilder.new("users")
  .where("age > 18")
  .where("status = 'active'")
  .order(:name, :asc)
  .limit(10)

puts query.to_sql

# ۲. HTML Builder DSL
class HTMLBuilder
  def initialize
    @output = +""
  end

  def tag(name, attrs = {}, &block)
    @output << "<#{name}"
    attrs.each { |k, v| @output << " #{k}=\"#{v}\"" }
    @output << ">"
    instance_eval(&block) if block
    @output << "</#{name}>"
    self
  end

  def text(str)
    @output << str
    self
  end

  def to_s
    @output
  end
end

puts "\n--- HTML Builder ---"
html = HTMLBuilder.new
html.tag(:div, class: "container") do
  tag(:h1) { text("Hello World") }
  tag(:p, class: "intro") { text("This is a paragraph.") }
  tag(:ul) do
    tag(:li) { text("Item 1") }
    tag(:li) { text("Item 2") }
  end
end
puts html.to_s

# ۳. Config DSL
class ConfigDSL
  def initialize
    @config = {}
  end

  def method_missing(name, *args, &block)
    if block_given?
      # Nested config
      nested = ConfigDSL.new
      nested.instance_eval(&block)
      @config[name] = nested.to_h
    elsif args.empty?
      # Getter
      @config[name]
    else
      # Setter
      @config[name] = args.first
    end
  end

  def respond_to_missing?(name, include_private = false)
    true
  end

  def to_h
    @config
  end
end

puts "\n--- Config DSL ---"
config = ConfigDSL.new
config.instance_eval do
  app_name "MyApp"
  version "1.0.0"
  debug true

  database do
    host "localhost"
    port 5432
    name "myapp_db"
  end

  server do
    host "0.0.0.0"
    port 3000
    workers 4
  end
end

puts config.to_h.inspect

# ۴. Task DSL
class TaskDSL
  def initialize
    @tasks = []
    @current = nil
  end

  def task(name, &block)
    @current = { name: name, subtasks: [] }
    instance_eval(&block) if block
    @tasks << @current
    @current = nil
  end

  def subtask(name, &block)
    return unless @current
    sub = { name: name, subtasks: [] }
    @current[:subtasks] << sub
    old_current = @current
    @current = sub
    instance_eval(&block) if block
    @current = old_current
  end

  def description(text)
    @current[:description] = text if @current
  end

  def priority(level)
    @current[:priority] = level if @current
  end

  def to_a
    @tasks
  end
end

puts "\n--- Task DSL ---"
tasks = TaskDSL.new
tasks.instance_eval do
  task "Write documentation" do
    description "Write README and API docs"
    priority :high
    subtask "README" do
      description "Main readme file"
    end
    subtask "API docs" do
      description "API documentation"
    end
  end

  task "Fix bugs" do
    description "Fix critical bugs"
    priority :urgent
    subtask "Login bug" do
      description "Fix login redirect"
    end
  end
end

require 'json'
puts JSON.pretty_generate(tasks.to_a)

puts "\nDSL BUILDER OK"
