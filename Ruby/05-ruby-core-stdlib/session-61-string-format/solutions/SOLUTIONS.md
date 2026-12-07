# پاسخ تمرین‌های جلسه ۶۱

## آسان
```ruby
sprintf("%d", 42)        # "42"
sprintf("%s", "hello")   # "hello"
sprintf("%f", 3.14)      # "3.140000"
sprintf("%x", 255)       # "ff"
```

### ۲. Width و precision
```ruby
sprintf("%5d", 42)       # "   42"
sprintf("%-5d", 42)      # "42   "
sprintf("%.2f", 3.14159) # "3.14"
```

## متوسط
```ruby
sprintf("%05d", 42)      # "00042"
sprintf("%+d", 42)       # "+42"
sprintf("%x", 255)       # "ff"
```

### ۴. Table
```ruby
def print_table(headers, rows)
  widths = headers.map.with_index do |h, i|
    [h.length] + rows.map { |r| r[i].to_s.length }.max
  end
  puts headers.map.with_index { |h, i| h.ljust(widths[i]) }.join(" | ")
  rows.each do |row|
    puts row.map.with_index { |c, i| c.to_s.ljust(widths[i]) }.join(" | ")
  end
end
```

### ۵. Currency/Percentage
```ruby
sprintf("%s%.2f", "$", 1234.56)  # "$1234.56"
sprintf("%.1f%%", 85.6)          # "85.6%"
```

## سخت
```ruby
def progress_bar(percent, width = 50)
  filled = (percent * width / 100).round
  "[" + "#" * filled + "-" * (width - filled) + "] #{percent}%"
end
```

### ۷. Report
```ruby
puts sprintf("%-20s %10s %10s", "Name", "Revenue", "Profit")
puts "-" * 45
data.each do |row|
  puts sprintf("%-20s %10.2f %10.2f", row[:name], row[:revenue], row[:profit])
end
```
