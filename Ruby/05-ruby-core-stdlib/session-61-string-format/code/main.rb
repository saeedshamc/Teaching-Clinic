# جلسه ۶۱ — String format Demo
puts "=== String format ==="

# sprintf و format
puts "\n--- sprintf و format ---"
puts sprintf("%d", 42)
puts sprintf("%s", "hello")
puts sprintf("%f", 3.14159)
puts sprintf("%x", 255)
puts sprintf("%o", 8)
puts sprintf("%b", 5)
puts sprintf("%e", 12345.678)
puts sprintf("%g", 0.00001)

puts format("%d", 42)
puts format("%s", "hello")

puts sprintf("%s is %d years old", "John", 30)
puts format("%s: %d/%d/%d", "Date", 2024, 1, 15)

# Width و Precision
puts "\n--- Width و Precision ---"
puts sprintf("%5d|", 42)
puts sprintf("%-5d|", 42)
puts sprintf("%05d|", 42)
puts sprintf("%5.2f|", 3.14159)
puts sprintf("%.2f", 3.14159)
puts sprintf("%.0f", 3.14159)
puts sprintf("%.4f", 3.14159)
puts sprintf("%.3s|", "hello")
puts sprintf("%10.3s|", "hello")

# Padding و Alignment
puts "\n--- Padding و Alignment ---"
puts sprintf("%-10s|", "left")
puts sprintf("%-10s|", "center")
puts sprintf("%10d|", 42)
puts sprintf("%10s|", "right")

def center_align(text, width)
  padding = width - text.length
  left = padding / 2
  right = padding - left
  " " * left + text + " " * right
end

puts "|#{center_align("center", 20)}|"

puts sprintf("%08d", 42)
puts sprintf("%08.2f", 3.14)

# Number formatting
puts "\n--- Number Formatting ---"
puts sprintf("%d", 42)
puts sprintf("%5d", 42)
puts sprintf("%-5d", 42)
puts sprintf("%05d", 42)
puts sprintf("%+d", 42)
puts sprintf("% d", 42)
puts sprintf("%x", 255)
puts sprintf("%X", 255)
puts sprintf("%o", 8)
puts sprintf("%b", 5)

puts sprintf("%f", 3.14159)
puts sprintf("%.2f", 3.14159)
puts sprintf("%10.2f", 3.14159)
puts sprintf("%-10.2f", 3.14159)
puts sprintf("%e", 12345.678)
puts sprintf("%g", 0.00001)
puts sprintf("%g", 1000000)

def format_number(num)
  num.to_s.reverse.gsub(/(\d{3})(?=\d)/, '\\1,').reverse
end

puts format_number(1234567)
puts format_number(1234567890)

# Practical patterns
puts "\n--- Practical Patterns ---"

# Table formatting
def print_table(headers, rows)
  widths = headers.map.with_index do |header, i|
    [header.length, rows.map { |row| row[i].to_s.length }.max].max
  end

  puts headers.map.with_index { |h, i| h.ljust(widths[i]) }.join(" | ")
  puts widths.map { |w| "-" * w }.join("-+-")

  rows.each do |row|
    puts row.map.with_index { |cell, i| cell.to_s.ljust(widths[i]) }.join(" | ")
  end
end

headers = ["Name", "Age", "City"]
rows = [
  ["John", 30, "Tehran"],
  ["Mary", 25, "Isfahan"],
  ["Bob", 35, "Shiraz"]
]

print_table(headers, rows)

# Currency formatting
def format_currency(amount, currency = "$")
  sprintf("%s%.2f", currency, amount)
end

puts format_currency(1234.56)
puts format_currency(1234.56, "€")
puts format_currency(1234.56, "£")

# Percentage formatting
def format_percentage(value, precision = 1)
  sprintf("%.#{precision}f%%", value * 100)
end

puts format_percentage(0.856)
puts format_percentage(0.856, 2)
puts format_percentage(0.5)

# Progress bar
def progress_bar(percent, width = 50)
  filled = (percent * width / 100).round
  empty = width - filled
  "[" + "#" * filled + "-" * empty + "] #{percent}%"
end

puts progress_bar(0)
puts progress_bar(25)
puts progress_bar(50)
puts progress_bar(75)
puts progress_bar(100)

puts "\nSESSION61-OK"
