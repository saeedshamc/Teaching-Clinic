# پروژهٔ جلسه ۶۶ — Data Analytics Engine Solution
puts "=== Data Analytics Engine ==="

class DataAnalyzer
  attr_reader :data

  def initialize(data)
    @data = data
  end

  def where(&block)
    DataAnalyzer.new(@data.select(&block))
  end

  def where_eq(field, value)
    DataAnalyzer.new(@data.select { |row| row[field] == value })
  end

  def where_gt(field, value)
    DataAnalyzer.new(@data.select { |row| row[field] > value })
  end

  def where_lt(field, value)
    DataAnalyzer.new(@data.select { |row| row[field] < value })
  end

  def where_gte(field, value)
    DataAnalyzer.new(@data.select { |row| row[field] >= value })
  end

  def where_lte(field, value)
    DataAnalyzer.new(@data.select { |row| row[field] <= value })
  end

  def order_by(field, desc = false)
    sorted = @data.sort_by { |row| row[field] }
    sorted.reverse! if desc
    DataAnalyzer.new(sorted)
  end

  def order_by_multi(fields)
    sorted = @data.sort_by do |row|
      fields.map { |field, desc| desc ? -row[field] : row[field] }
    end
    DataAnalyzer.new(sorted)
  end

  def select(*fields)
    DataAnalyzer.new(@data.map do |row|
      fields.each_with_object({}) { |field, hash| hash[field] = row[field] }
    end)
  end

  def group_by(field, &block)
    groups = @data.group_by { |row| row[field] }
    return groups unless block

    groups.transform_values(&block)
  end

  def aggregate(field, operation = :sum)
    values = @data.map { |row| row[field] }

    case operation
    when :sum
      values.sum
    when :avg, :mean
      values.sum.to_f / values.size
    when :min
      values.min
    when :max
      values.max
    when :count
      values.size
    when :median
      sorted = values.sort
      mid = sorted.size / 2
      sorted.size.odd? ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2.0
    when :mode
      values.tally.max_by { |_, count| count }&.first
    else
      raise ArgumentError, "Unknown operation: #{operation}"
    end
  end

  def stats(field)
    values = @data.map { |row| row[field] }
    {
      count: values.size,
      sum: values.sum,
      mean: values.sum.to_f / values.size,
      min: values.min,
      max: values.max,
      median: aggregate(field, :median),
      mode: aggregate(field, :mode)
    }
  end

  def first(n = nil)
    n ? @data.first(n) : @data.first
  end

  def last(n = nil)
    n ? @data.last(n) : @data.last
  end

  def size
    @data.size
  end

  def empty?
    @data.empty?
  end

  def to_a
    @data
  end

  def each(&block)
    @data.each(&block)
  end

  def map(&block)
    @data.map(&block)
  end

  def report(title = "Data Report")
    puts "=" * 60
    puts title.center(60)
    puts "=" * 60
    puts "Total records: #{@data.size}"
    puts ""

    # Numeric fields stats
    numeric_fields = @data.first&.keys&.select do |field|
      @data.all? { |row| row[field].is_a?(Numeric) }
    end || []

    numeric_fields.each do |field|
      stats = self.stats(field)
      puts "#{field}:"
      puts "  Count: #{stats[:count]}"
      puts "  Sum: #{stats[:sum]}"
      puts "  Mean: #{stats[:mean].round(2)}"
      puts "  Min: #{stats[:min]}"
      puts "  Max: #{stats[:max]}"
      puts "  Median: #{stats[:median]}"
      puts "  Mode: #{stats[:mode]}"
      puts ""
    end
  end
end

# Sample dataset
sales = [
  { date: "2024-01-01", product: "Laptop", category: "Electronics", quantity: 5, price: 1200, region: "North" },
  { date: "2024-01-02", product: "Phone", category: "Electronics", quantity: 10, price: 800, region: "South" },
  { date: "2024-01-03", product: "Headphones", category: "Audio", quantity: 20, price: 150, region: "North" },
  { date: "2024-01-04", product: "Mouse", category: "Accessories", quantity: 30, price: 50, region: "East" },
  { date: "2024-01-05", product: "Keyboard", category: "Accessories", quantity: 15, price: 100, region: "West" },
  { date: "2024-01-06", product: "Laptop", category: "Electronics", quantity: 3, price: 1200, region: "South" },
  { date: "2024-01-07", product: "Phone", category: "Electronics", quantity: 8, price: 800, region: "North" },
  { date: "2024-01-08", product: "Headphones", category: "Audio", quantity: 25, price: 150, region: "East" }
]

analyzer = DataAnalyzer.new(sales)

puts "=== Data Analytics Engine ==="

# Basic queries
puts "\nTotal sales: #{analyzer.size}"

# Filter by category
puts "\nElectronics sales:"
electronics = analyzer.where_eq(:category, "Electronics")
electronics.each do |sale|
  puts "  #{sale[:product]}: #{sale[:quantity]} x $#{sale[:price]}"
end

# Aggregate by category
groups = analyzer.group_by(:category)
groups.each do |category, items|
  total_revenue = items.sum { |i| i[:quantity] * i[:price] }
  total_quantity = items.sum { |i| i[:quantity] }
  puts "#{category}: #{total_quantity} items, $#{total_revenue} revenue"
end

# Statistics
puts "\nPrice statistics:"
price_stats = analyzer.stats(:price)
puts "  Count: #{price_stats[:count]}"
puts "  Mean: $#{price_stats[:mean].round(2)}"
puts "  Min: $#{price_stats[:min]}"
puts "  Max: $#{price_stats[:max]}"
puts "  Median: $#{price_stats[:median]}"

# Top selling products
puts "\nTop selling products:"
product_groups = analyzer.group_by(:product)
product_stats = product_groups.map do |product, items|
  {
    product: product,
    total_quantity: items.sum { |i| i[:quantity] },
    total_revenue: items.sum { |i| i[:quantity] * i[:price] }
  }
end

product_stats.sort_by { |p| -p[:total_revenue] }.first(3).each do |stat|
  puts "  #{stat[:product]}: #{stat[:total_quantity]} units, $#{stat[:total_revenue]}"
end

# Regional analysis
puts "\nRegional analysis:"
region_groups = analyzer.group_by(:region)
region_groups.each do |region, items|
  total = items.sum { |i| i[:quantity] * i[:price] }
  puts "  #{region}: $#{total}"
end

# Date range query
puts "\nSales in first half of January:"
early_jan = analyzer.where { |sale| sale[:date] <= "2024-01-04" }
early_jan.each do |sale|
  puts "  #{sale[:date]}: #{sale[:product]}"
end

# Full report
analyzer.report("Sales Analysis Report")

puts "\nPROJECT-COMPLETE"
