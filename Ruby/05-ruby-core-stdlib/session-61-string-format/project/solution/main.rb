# پروژهٔ جلسه ۶۱ — Report Generator Solution
require 'csv'

puts "=== Report Generator ==="

class ReportGenerator
  attr_reader :title, :data, :columns

  def initialize(title, columns)
    @title = title
    @columns = columns  # [{name:, key:, format:, align:}]
    @data = []
  end

  def add_row(row)
    @data << row
  end

  def add_rows(rows)
    rows.each { |row| add_row(row) }
  end

  def generate_text
    output = []
    output << "=" * 80
    output << @title.center(80)
    output << "=" * 80
    output << ""

    # Calculate column widths
    widths = @columns.map do |col|
      header_width = col[:name].length
      data_width = @data.map { |row| format_value(row[col[:key]], col).length }.max || 0
      [header_width, data_width].max
    end

    # Header
    output << @columns.map.with_index do |col, i|
      col[:name].ljust(widths[i])
    end.join(" | ")
    output << widths.map { |w| "-" * w }.join("-+-")

    # Rows
    @data.each do |row|
      output << @columns.map.with_index do |col, i|
        format_value(row[col[:key]], col).ljust(widths[i])
      end.join(" | ")
    end

    output << ""
    output << summary_stats
    output.join("\n")
  end

  def generate_csv
    CSV.generate do |csv|
      csv << @columns.map { |col| col[:name] }
      @data.each do |row|
        csv << @columns.map { |col| row[col[:key]] }
      end
    end
  end

  private

  def format_value(value, col)
    case col[:format]
    when :currency
      sprintf("%s%.2f", col[:currency] || "$", value.to_f)
    when :percentage
      sprintf("%.1f%%", value.to_f * 100)
    when :number
      value.to_s.reverse.gsub(/(\d{3})(?=\d)/, '\\1,').reverse
    when :decimal
      sprintf("%.#{col[:precision] || 2}f", value.to_f)
    when :integer
      sprintf("%d", value.to_i)
    else
      value.to_s
    end
  end

  def summary_stats
    lines = []
    lines << "Summary:"
    lines << "  Total rows: #{@data.size}"

    # Numeric columns summary
    numeric_cols = @columns.select { |c| [:currency, :percentage, :number, :decimal, :integer].include?(c[:format]) }
    numeric_cols.each do |col|
      values = @data.map { |row| row[col[:key]].to_f }
      next if values.empty?

      total = values.sum
      avg = total / values.size
      min = values.min
      max = values.max

      lines << "  #{col[:name]}:"
      lines << "    Total: #{format_value(total, col)}"
      lines << "    Average: #{format_value(avg, col)}"
      lines << "    Min: #{format_value(min, col)}"
      lines << "    Max: #{format_value(max, col)}"
    end

    lines.join("\n")
  end
end

# Sample data
columns = [
  { name: "Product", key: :product, format: :string },
  { name: "Category", key: :category, format: :string },
  { name: "Price", key: :price, format: :currency, currency: "$" },
  { name: "Quantity", key: :quantity, format: :integer },
  { name: "Discount", key: :discount, format: :percentage }
]

report = ReportGenerator.new("Sales Report - January 2024", columns)

report.add_rows([
  { product: "Laptop", category: "Electronics", price: 1200.00, quantity: 5, discount: 0.10 },
  { product: "Phone", category: "Electronics", price: 800.00, quantity: 10, discount: 0.15 },
  { product: "Headphones", category: "Audio", price: 150.00, quantity: 20, discount: 0.05 },
  { product: "Mouse", category: "Accessories", price: 50.00, quantity: 30, discount: 0.00 },
  { product: "Keyboard", category: "Accessories", price: 100.00, quantity: 15, discount: 0.20 }
])

puts report.generate_text

puts "\n" + "=" * 80
puts "CSV Export:"
puts "=" * 80
puts report.generate_csv

puts "\nPROJECT-COMPLETE"
