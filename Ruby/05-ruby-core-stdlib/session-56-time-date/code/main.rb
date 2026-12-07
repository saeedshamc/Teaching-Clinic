# جلسه ۵۶ — Time و Date Demo
require 'time'
require 'date'

puts "=== Time و Date ==="

# Time class
puts "\n--- Time Class ---"
now = Time.now
puts "now: #{now}"
puts "year: #{now.year}"
puts "month: #{now.month}"
puts "day: #{now.day}"
puts "hour: #{now.hour}"
puts "min: #{now.min}"
puts "sec: #{now.sec}"
puts "wday: #{now.wday}"
puts "yday: #{now.yday}"
puts "zone: #{now.zone}"

# create time
t = Time.new(2024, 1, 15, 10, 30, 45)
puts "created: #{t}"

# parse time
t = Time.parse("2024-01-15 10:30:45")
puts "parsed: #{t}"

t = Time.iso8601("2024-01-15T10:30:45Z")
puts "iso8601: #{t}"

# format time
puts "strftime %Y-%m-%d %H:%M:%S: #{now.strftime("%Y-%m-%d %H:%M:%S")}"
puts "strftime %A, %B %d, %Y: #{now.strftime("%A, %B %d, %Y")}"
puts "strftime %I:%M %p: #{now.strftime("%I:%M %p")}"

# Time arithmetic
puts "\n--- Time Arithmetic ---"
now = Time.now
future = now + 3600
past = now - 86400
puts "future (+1h): #{future.strftime("%H:%M")}"
puts "past (-1d): #{past.strftime("%Y-%m-%d")}"

t1 = Time.new(2024, 1, 1)
t2 = Time.new(2024, 1, 15)
diff = t2 - t1
puts "days between: #{diff / 86400}"

# Time zones
puts "\n--- Time Zones ---"
utc = Time.now.utc
puts "utc zone: #{utc.zone}"
local = Time.now
puts "local zone: #{local.zone}"
t = Time.now
puts "utc: #{t.utc}"
puts "getlocal(+03:30): #{t.getlocal("+03:30")}"

# Date class
puts "\n--- Date Class ---"
today = Date.today
puts "today: #{today}"
puts "year: #{today.year}"
puts "month: #{today.month}"
puts "day: #{today.day}"
puts "wday: #{today.wday}"
puts "yday: #{today.yday}"

# create date
d = Date.new(2024, 1, 15)
puts "created: #{d}"

# parse date
d = Date.parse("2024-01-15")
puts "parsed: #{d}"

# format date
puts "strftime %Y-%m-%d: #{today.strftime("%Y-%m-%d")}"
puts "strftime %A, %B %d, %Y: #{today.strftime("%A, %B %d, %Y")}"
puts "strftime %d/%m/%Y: #{today.strftime("%d/%m/%Y")}"

# date arithmetic
tomorrow = today + 1
next_week = today + 7
last_month = today << 1
next_month = today >> 1
puts "tomorrow: #{tomorrow}"
puts "next_week: #{next_week}"
puts "last_month: #{last_month}"
puts "next_month: #{next_month}"

# DateTime
puts "\n--- DateTime ---"
dt = DateTime.now
puts "datetime: #{dt}"
puts "year: #{dt.year}"
puts "hour: #{dt.hour}"
puts "min: #{dt.min}"

dt = DateTime.new(2024, 1, 15, 10, 30, 45)
puts "created: #{dt}"

dt = DateTime.iso8601("2024-01-15T10:30:45+03:30")
puts "iso8601: #{dt}"

time = dt.to_time
puts "to_time: #{time}"
date = dt.to_date
puts "to_date: #{date}"

# Practical patterns
puts "\n--- Age Calculation ---"
birth_date = Date.new(1990, 5, 15)
today = Date.today
age = today.year - birth_date.year
birthday_passed = today.month > birth_date.month ||
                  (today.month == birth_date.month && today.day >= birth_date.day)
age -= 1 unless birthday_passed
puts "Age: #{age}"

# Business days
puts "\n--- Business Days ---"
def business_days_between(start_date, end_date)
  count = 0
  current = start_date
  while current < end_date
    count += 1 if current.wday >= 1 && current.wday <= 5
    current += 1
  end
  count
end

start = Date.new(2024, 1, 1)
end_date = Date.new(2024, 1, 31)
puts "Business days: #{business_days_between(start, end_date)}"

# Date formatting
puts "\n--- Date Formatting ---"
def format_date(date, format = :long)
  case format
  when :short
    date.strftime("%m/%d/%Y")
  when :long
    date.strftime("%A, %B %d, %Y")
  when :iso
    date.strftime("%Y-%m-%d")
  when :us
    date.strftime("%m/%d/%Y")
  else
    date.to_s
  end
end

puts "short: #{format_date(Date.today, :short)}"
puts "long: #{format_date(Date.today, :long)}"
puts "iso: #{format_date(Date.today, :iso)}"
puts "us: #{format_date(Date.today, :us)}"

puts "\nSESSION56-OK"
