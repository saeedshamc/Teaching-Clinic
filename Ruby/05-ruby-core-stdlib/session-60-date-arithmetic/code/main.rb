# جلسه ۶۰ — Date arithmetic Demo
require 'date'

puts "=== Date arithmetic ==="

# Date arithmetic
puts "\n--- Date Arithmetic ---"
d = Date.new(2024, 1, 15)
puts "start: #{d}"
puts "+1 day: #{d + 1}"
puts "-1 day: #{d - 1}"
puts "+7 days: #{d + 7}"
puts "-7 days: #{d - 7}"
puts "+30 days: #{d + 30}"
puts "\nmonths:"
puts "  >>1: #{d >> 1}"
puts "  <<1: #{d << 1}"
puts "  >>3: #{d >> 3}"
puts "  <<6: #{d << 6}"
puts "\nyears:"
puts "  >>12: #{d >> 12}"
puts "  <<12: #{d << 12}"
puts "  >>24: #{d >> 24}"

# month-end dates
d = Date.new(2024, 1, 31)
puts "\nmonth-end (leap): #{d >> 1}"
d = Date.new(2023, 1, 31)
puts "month-end (non-leap): #{d >> 1}"

# Date ranges و iteration
puts "\n--- Date Ranges و Iteration ---"
start_date = Date.new(2024, 1, 1)
end_date = Date.new(2024, 1, 31)

puts "All days in Jan 2024:"
count = 0
start_date.step(end_date, 7) do |date|
  puts "  #{date}"
  count += 1
  break if count >= 5
end

days = (end_date - start_date).to_i + 1
puts "Days in range: #{days}"

# business days
def business_days(start_date, end_date)
  count = 0
  current = start_date
  while current <= end_date
    count += 1 if current.wday >= 1 && current.wday <= 5
    current += 1
  end
  count
end

puts "Business days in Jan 2024: #{business_days(start_date, end_date)}"

# Business days و holidays
puts "\n--- Business Calendar ---"
class BusinessCalendar
  attr_reader :holidays

  def initialize(holidays = [])
    @holidays = holidays.map { |d| d.is_a?(String) ? Date.parse(d) : d }
  end

  def business_day?(date)
    date.wday >= 1 && date.wday <= 5 && !holiday?(date)
  end

  def holiday?(date)
    @holidays.include?(date)
  end

  def add_business_days(date, days)
    current = date
    added = 0

    while added < days
      current += 1
      added += 1 if business_day?(current)
    end

    current
  end

  def business_days_between(start_date, end_date)
    count = 0
    current = start_date
    while current <= end_date
      count += 1 if business_day?(current)
      current += 1
    end
    count
  end
end

holidays = [
  Date.new(2024, 1, 1),
  Date.new(2024, 3, 20),
  Date.new(2024, 12, 25)
]

calendar = BusinessCalendar.new(holidays)
puts "Jan 1 business day? #{calendar.business_day?(Date.new(2024, 1, 1))}"
puts "Jan 2 business day? #{calendar.business_day?(Date.new(2024, 1, 2))}"
puts "Jan 6 business day? #{calendar.business_day?(Date.new(2024, 1, 6))}"

start = Date.new(2024, 1, 1)
result = calendar.add_business_days(start, 5)
puts "5 business days after Jan 1: #{result}"

# Recurring date patterns
puts "\n--- Recurring Date Patterns ---"
def daily_dates(start_date, count)
  (0...count).map { |i| start_date + i }
end

def weekly_dates(start_date, count)
  (0...count).map { |i| start_date + (i * 7) }
end

def monthly_dates(start_date, count)
  (0...count).map do |i|
    month = start_date.month + i
    year = start_date.year + (month - 1) / 12
    month = ((month - 1) % 12) + 1
    day = [start_date.day, Date.new(year, month, -1).day].min
    Date.new(year, month, day)
  end
end

def yearly_dates(start_date, count)
  (0...count).map { |i| start_date >> (i * 12) }
end

start = Date.new(2024, 1, 15)
puts "Daily (5): #{daily_dates(start, 5).inspect}"
puts "Weekly (4): #{weekly_dates(start, 4).inspect}"
puts "Monthly (6): #{monthly_dates(start, 6).inspect}"
puts "Yearly (3): #{yearly_dates(start, 3).inspect}"

# Date validation
puts "\n--- Date Validation ---"
def valid_date?(year, month, day)
  Date.new(year, month, day)
  true
rescue ArgumentError
  false
end

puts "2024-02-29: #{valid_date?(2024, 2, 29)}"
puts "2023-02-29: #{valid_date?(2023, 2, 29)}"
puts "2024-13-01: #{valid_date?(2024, 13, 1)}"
puts "2024-01-32: #{valid_date?(2024, 1, 32)}"

def leap_year?(year)
  (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)
end

puts "leap 2024: #{leap_year?(2024)}"
puts "leap 2023: #{leap_year?(2023)}"
puts "leap 2000: #{leap_year?(2000)}"
puts "leap 1900: #{leap_year?(1900)}"

def days_in_month(year, month)
  Date.new(year, month, -1).day
end

puts "days in Feb 2024: #{days_in_month(2024, 2)}"
puts "days in Feb 2023: #{days_in_month(2023, 2)}"
puts "days in Apr 2024: #{days_in_month(2024, 4)}"

# Practical use cases
puts "\n--- Practical Use Cases ---"

# Age calculation
def calculate_age(birth_date, on_date = Date.today)
  age = on_date.year - birth_date.year
  birthday_passed = on_date.month > birth_date.month ||
                    (on_date.month == birth_date.month && on_date.day >= birth_date.day)
  age -= 1 unless birthday_passed
  age
end

puts "Age (born 1990-05-15): #{calculate_age(Date.new(1990, 5, 15))}"

# Deadline calculator
def add_business_days(start_date, days)
  current = start_date
  added = 0
  while added < days
    current += 1
    added += 1 if current.wday >= 1 && current.wday <= 5
  end
  current
end

start = Date.new(2024, 1, 1)
deadline = add_business_days(start, 5)
puts "Deadline (5 business days): #{deadline}"

# Date range generator
def date_range(start_date, end_date, step = 1)
  dates = []
  current = start_date
  while current <= end_date
    dates << current
    current += step
  end
  dates
end

puts "Every 7 days in Jan: #{date_range(Date.new(2024, 1, 1), Date.new(2024, 1, 31), 7).inspect}"

puts "\nSESSION60-OK"
