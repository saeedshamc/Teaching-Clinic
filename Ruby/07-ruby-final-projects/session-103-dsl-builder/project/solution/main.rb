# پاسخ پروژه جلسه ۱۰۳ — DSL Builder
puts "=== DSL Builder Project ==="

# ─── Query Builder ───
class QueryBuilder
  def initialize(table)
    @table = table
    @type = :select
    @conditions = []
    @order = nil
    @limit = nil
    @offset = nil
    @select = nil
    @set = nil
  end

  def select(*fields)
    @select = fields
    self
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

  def delete
    @type = :delete
    self
  end

  def update(set_clause)
    @type = :update
    @set = set_clause
    self
  end

  def to_sql
    case @type
    when :select
      sql = "SELECT #{@select ? @select.join(', ') : '*'} FROM #{@table}"
      sql += " WHERE #{@conditions.join(' AND ')}" unless @conditions.empty?
      sql += " ORDER BY #{@order[:field]} #{@order[:direction]}" if @order
      sql += " LIMIT #{@limit}" if @limit
      sql += " OFFSET #{@offset}" if @offset
      sql
    when :delete
      "DELETE FROM #{@table}#{where_clause}"
    when :update
      "UPDATE #{@table} SET #{@set}#{where_clause}"
    end
  end

  private

  def where_clause
    @conditions.empty? ? "" : " WHERE #{@conditions.join(' AND ')}"
  end
end

# ─── HTML Builder ───
class HTMLBuilder
  VOID_TAGS = %w[input img br hr meta link].freeze

  def initialize
    @output = +""
  end

  def tag(name, attrs = {}, &block)
    if VOID_TAGS.include?(name.to_s)
      @output << "<#{name}#{attrs.map { |k, v| " #{k}=\"#{v}\"" }.join}>"
    else
      @output << "<#{name}"
      attrs.each { |k, v| @output << " #{k}=\"#{v}\"" }
      @output << ">"
      instance_eval(&block) if block
      @output << "</#{name}>"
    end
    self
  end

  def text(str)
    @output << CGI.escapeHTML(str.to_s)
    self
  end

  def to_s
    @output
  end
end

require 'cgi'

# ─── Config DSL ───
class ConfigDSL
  def initialize
    @config = {}
    @validations = []
  end

  def method_missing(name, *args, &block)
    if block_given?
      nested = ConfigDSL.new
      nested.instance_eval(&block)
      @config[name] = nested.to_h
    elsif args.empty?
      @config[name]
    else
      @config[name] = args.first
    end
  end

  def respond_to_missing?(name, include_private = false)
    true
  end

  def validate(&block)
    @validations << block
  end

  def valid?
    @validations.all? { |v| instance_exec(&v) }
  end

  def to_h
    @config
  end
end

# ─── Task DSL ───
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
    old = @current
    @current = sub
    instance_eval(&block) if block
    @current = old
  end

  def description(text)
    @current[:description] = text if @current
  end

  def priority(level)
    @current[:priority] = level if @current
  end

  def depends_on(*names)
    @current[:depends_on] = names if @current
  end

  def to_a
    @tasks
  end
end

# ─── Demo ───
puts "--- Query Builder ---"
puts QueryBuilder.new("users")
  .where("age > 18")
  .where("status = 'active'")
  .order(:name, :asc)
  .limit(10)
  .to_sql

puts "\nDELETE:"
puts QueryBuilder.new("users").where("id = 1").delete.to_sql

puts "\nUPDATE:"
puts QueryBuilder.new("users").where("id = 1").update("name = 'Ali'").to_sql

puts "\n--- HTML Builder ---"
html = HTMLBuilder.new
html.tag(:div, class: "container") do
  tag(:h1) { text("Hello World") }
  tag(:p) { text("This is <b>not</b> bold") }
  tag(:input, type: "text", name: "email")
  tag(:img, src: "photo.jpg", alt: "Photo")
  tag(:ul) do
    tag(:li) { text("Item 1") }
    tag(:li) { text("Item 2") }
  end
end
puts html.to_s

puts "\n--- Config DSL ---"
config = ConfigDSL.new
config.instance_eval do
  app_name "MyApp"
  version "1.0.0"
  debug true

  validate { !app_name.nil? }
  validate { version.start_with?("1.") }

  database do
    host "localhost"
    port 5432
  end
end
puts config.to_h.inspect
puts "Valid: #{config.valid?}"

puts "\n--- Task DSL ---"
tasks = TaskDSL.new
tasks.instance_eval do
  task "Write docs" do
    description "Write documentation"
    priority :high
    subtask "README" do
      description "Main readme"
    end
  end

  task "Deploy" do
    description "Deploy to production"
    priority :urgent
    depends_on "Write docs"
  end
end
require 'json'
puts JSON.pretty_generate(tasks.to_a)

puts "\nPROJECT-COMPLETE"
