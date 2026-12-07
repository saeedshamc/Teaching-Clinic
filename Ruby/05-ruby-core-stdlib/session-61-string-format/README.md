# جلسه ۶۱ — String format

## اهداف یادگیری
- sprintf و format برای string formatting
- Format specifiers (%d, %s, %f, %x, etc.)
- Width و precision
- Padding و alignment
- Number formatting
- Practical formatting patterns

## sprintf و format

```ruby
# sprintf — returns formatted string
puts sprintf("%d", 42)        # => "42"
puts sprintf("%s", "hello")    # => "hello"
puts sprintf("%f", 3.14159)    # => "3.141590"
puts sprintf("%x", 255)        # => "ff"
puts sprintf("%o", 8)          # => "10"
puts sprintf("%b", 5)          # => "101"
puts sprintf("%e", 12345.678)  # => "1.234568e+04"
puts sprintf("%g", 0.00001)    # => "1.0e-05"

# format — same as sprintf
puts format("%d", 42)          # => "42"
puts format("%s", "hello")     # => "hello"

# multiple arguments
puts sprintf("%s is %d years old", "John", 30)  # => "John is 30 years old"
puts format("%s: %d/%d/%d", "Date", 2024, 1, 15) # => "Date: 2024/1/15"
```

## Width و Precision

```ruby
# width — minimum field width
puts sprintf("%5d", 42)        # => "   42" (right-aligned)
puts sprintf("%-5d", 42)       # => "42   " (left-aligned)
puts sprintf("%05d", 42)       # => "00042" (zero-padded)
puts sprintf("%5.2f", 3.14159) # => " 3.14" (width 5, precision 2)

# precision — decimal places for floats
puts sprintf("%.2f", 3.14159)  # => "3.14"
puts sprintf("%.0f", 3.14159)  # => "3"
puts sprintf("%.4f", 3.14159)  # => "3.1416"

# string precision — max characters
puts sprintf("%.3s", "hello")  # => "hel"
puts sprintf("%10.3s", "hello") # => "       hel"
```

## Padding و Alignment

```ruby
# left-align (default for strings)
puts sprintf("%-10s|", "left")    # => "left      |"
puts sprintf("%-10s|", "center")  # => "center    |"

# right-align (default for numbers)
puts sprintf("%10d|", 42)         # => "        42|"
puts sprintf("%10s|", "right")    # => "     right|"

# center-align (manual)
def center_align(text, width)
  padding = width - text.length
  left = padding / 2
  right = padding - left
  " " * left + text + " " * right
end

puts "|#{center_align("center", 20)}|"

# zero-padding
puts sprintf("%08d", 42)    # => "00000042"
puts sprintf("%08.2f", 3.14) # => "00003.14"
```

## Number Formatting

```ruby
# integers
puts sprintf("%d", 42)           # => "42"
puts sprintf("%5d", 42)          # => "   42"
puts sprintf("%-5d", 42)         # => "42   "
puts sprintf("%05d", 42)         # => "00042"
puts sprintf("%+d", 42)          # => "+42"
puts sprintf("% d", 42)          # => " 42" (space for positive)
puts sprintf("%x", 255)          # => "ff"
puts sprintf("%X", 255)          # => "FF"
puts sprintf("%o", 8)            # => "10"
puts sprintf("%b", 5)            # => "101"

# floats
puts sprintf("%f", 3.14159)      # => "3.141590"
puts sprintf("%.2f", 3.14159)    # => "3.14"
puts sprintf("%10.2f", 3.14159)  # => "      3.14"
puts sprintf("%-10.2f", 3.14159) # => "3.14      "
puts sprintf("%e", 12345.678)    # => "1.234568e+04"
puts sprintf("%g", 0.00001)      # => "1.0e-05"
puts sprintf("%g", 1000000)      # => "1.0e+06"

# thousands separator (manual)
def format_number(num)
  num.to_s.reverse.gsub(/(\d{3})(?=\d)/, '\\1,').reverse
end

puts format_number(1234567)  # => "1,234,567"
puts format_number(1234567890) # => "1,234,567,890"
```

## Practical Formatting Patterns

### Table Formatting

```ruby
def print_table(headers, rows)
  # calculate column widths
  widths = headers.map.with_index do |header, i|
    [header.length, rows.map { |row| row[i].to_s.length }.max].max
  end

  # print header
  puts headers.map.with_index { |h, i| h.ljust(widths[i]) }.join(" | ")
  puts widths.map { |w| "-" * w }.join("-+-")

  # print rows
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
```

### Currency Formatting

```ruby
def format_currency(amount, currency = "$")
  sprintf("%s%.2f", currency, amount)
end

puts format_currency(1234.56)      # => "$1234.56"
puts format_currency(1234.56, "€") # => "€1234.56"
puts format_currency(1234.56, "£") # => "£1234.56"
```

### Percentage Formatting

```ruby
def format_percentage(value, precision = 1)
  sprintf("%.#{precision}f%%", value * 100)
end

puts format_percentage(0.856)    # => "85.6%"
puts format_percentage(0.856, 2) # => "85.60%"
puts format_percentage(0.5)      # => "50.0%"
```

### Progress Bar

```ruby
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
```

## کد این جلسه

`code/main.rb` — دمو string format.
