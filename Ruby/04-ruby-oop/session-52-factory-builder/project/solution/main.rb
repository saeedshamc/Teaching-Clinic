# پروژهٔ جلسه ۵۲ — Report Generator Solution
puts "=== Report Generator ==="

# Report types
class Report
  attr_reader :title, :data, :format

  def initialize(builder)
    @title = builder.title
    @data = builder.data
    @format = builder.format
  end

  def generate
    raise NotImplementedError
  end
end

class PDFReport < Report
  def generate
    puts "  Generating PDF report: #{@title}"
    puts "  Data rows: #{@data.size}"
    "PDF content"
  end
end

class HTMLReport < Report
  def generate
    puts "  Generating HTML report: #{@title}"
    puts "  Data rows: #{@data.size}"
    "<html>...</html>"
  end
end

class CSVReport < Report
  def generate
    puts "  Generating CSV report: #{@title}"
    puts "  Data rows: #{@data.size}"
    "csv,content"
  end
end

# Report factory
class ReportFactory
  def self.create(format, builder)
    case format
    when :pdf then PDFReport.new(builder)
    when :html then HTMLReport.new(builder)
    when :csv then CSVReport.new(builder)
    else raise "Unknown format: #{format}"
    end
  end
end

# Report builder
class ReportBuilder
  attr_accessor :title, :data, :format, :filters, :sort_by, :group_by

  def initialize
    @title = nil
    @data = []
    @format = :pdf
    @filters = []
    @sort_by = nil
    @group_by = nil
  end

  def title(value)
    @title = value
    self
  end

  def data(value)
    @data = value
    self
  end

  def format(value)
    @format = value
    self
  end

  def add_filter(&block)
    @filters << block
    self
  end

  def sort_by(field, direction = :asc)
    @sort_by = {field: field, direction: direction}
    self
  end

  def group_by(field)
    @group_by = field
    self
  end

  def build
    # apply filters
    filtered = @data.select { |row| @filters.all? { |f| f.call(row) } }

    # apply sorting
    if @sort_by
      filtered = filtered.sort_by { |row| row[@sort_by[:field]] }
      filtered.reverse! if @sort_by[:direction] == :desc
    end

    # apply grouping
    if @group_by
      filtered = filtered.group_by { |row| row[@group_by] }
    end

    builder = Struct.new(:title, :data, :format).new(@title, filtered, @format)
    ReportFactory.create(@format, builder)
  end
end

# Sample data
sales_data = [
  {product: "iPhone", category: "Electronics", amount: 999, date: "2024-01"},
  {product: "MacBook", category: "Electronics", amount: 1999, date: "2024-01"},
  {product: "AirPods", category: "Electronics", amount: 179, date: "2024-02"},
  {product: "Ruby Book", category: "Books", amount: 49, date: "2024-02"},
  {product: "Clean Code", category: "Books", amount: 45, date: "2024-03"},
  {product: "Nike Shoes", category: "Shoes", amount: 120, date: "2024-03"}
]

# Build reports
puts "Report Generator:"

# PDF report
pdf_report = ReportBuilder.new
  .title("Sales Report Q1 2024")
  .data(sales_data)
  .format(:pdf)
  .add_filter { |row| row[:amount] > 50 }
  .sort_by(:amount, :desc)
  .build

puts "\nPDF Report:"
pdf_report.generate

# HTML report
html_report = ReportBuilder.new
  .title("Electronics Sales")
  .data(sales_data)
  .format(:html)
  .add_filter { |row| row[:category] == "Electronics" }
  .sort_by(:date, :asc)
  .build

puts "\nHTML Report:"
html_report.generate

# CSV report with grouping
csv_report = ReportBuilder.new
  .title("Sales by Category")
  .data(sales_data)
  .format(:csv)
  .group_by(:category)
  .build

puts "\nCSV Report:"
csv_report.generate

puts "\nPROJECT-COMPLETE"
