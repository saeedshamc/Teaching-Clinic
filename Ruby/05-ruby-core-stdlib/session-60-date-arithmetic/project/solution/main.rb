# پروژهٔ جلسه ۶۰ — Project Deadline Calculator Solution
require 'date'

puts "=== Project Deadline Calculator ==="

class HolidayCalendar
  attr_reader :holidays

  def initialize(holidays = [])
    @holidays = holidays.map { |d| d.is_a?(String) ? Date.parse(d) : d }
  end

  def holiday?(date)
    @holidays.include?(date)
  end

  def business_day?(date)
    date.wday >= 1 && date.wday <= 5 && !holiday?(date)
  end
end

class DeadlineCalculator
  attr_reader :calendar

  def initialize(calendar = HolidayCalendar.new)
    @calendar = calendar
  end

  def add_business_days(start_date, days)
    current = start_date
    added = 0

    while added < days
      current += 1
      added += 1 if @calendar.business_day?(current)
    end

    current
  end

  def business_days_between(start_date, end_date)
    count = 0
    current = start_date
    while current <= end_date
      count += 1 if @calendar.business_day?(current)
      current += 1
    end
    count
  end

  def next_business_day(date)
    current = date + 1
    current += 1 until @calendar.business_day?(current)
    current
  end

  def previous_business_day(date)
    current = date - 1
    current -= 1 until @calendar.business_day?(current)
    current
  end
end

class Project
  attr_reader :name, :start_date, :duration_days, :deadline, :status

  def initialize(name, start_date, duration_days, calculator)
    @name = name
    @start_date = start_date
    @duration_days = duration_days
    @deadline = calculator.add_business_days(start_date, duration_days)
    @status = :pending
    @calculator = calculator
  end

  def business_days_elapsed(as_of = Date.today)
    return 0 if as_of < @start_date
    @calculator.business_days_between(@start_date, [as_of, @deadline].min)
  end

  def days_remaining(as_of = Date.today)
    return 0 if as_of > @deadline
    @calculator.business_days_between(as_of, @deadline)
  end

  def on_track?(as_of = Date.today)
    elapsed = business_days_elapsed(as_of)
    remaining = days_remaining(as_of)
    total = elapsed + remaining
    return true if total == 0

    (elapsed.to_f / total) >= 0.5  # at least 50% done
  end

  def mark_complete
    @status = :complete
  end

  def mark_delayed
    @status = :delayed
  end
end

# Setup calendar with holidays
holidays = [
  Date.new(2024, 1, 1),
  Date.new(2024, 3, 20),
  Date.new(2024, 12, 25)
]

calendar = HolidayCalendar.new(holidays)
calculator = DeadlineCalculator.new(calendar)

# Create projects
projects = [
  Project.new("Website Redesign", Date.new(2024, 1, 1), 30, calculator),
  Project.new("Mobile App", Date.new(2024, 1, 15), 45, calculator),
  Project.new("API Integration", Date.new(2024, 2, 1), 20, calculator)
]

puts "Projects:"
projects.each do |project|
  puts "  #{project.name}:"
  puts "    Start: #{project.start_date}"
  puts "    Duration: #{project.duration_days} business days"
  puts "    Deadline: #{project.deadline}"
  puts "    Status: #{project.status}"
  puts "    On track?: #{project.on_track?}"
  puts ""
end

# Test deadline calculation
puts "Deadline calculations:"
start = Date.new(2024, 1, 1)
[5, 10, 15, 20, 30].each do |days|
  deadline = calculator.add_business_days(start, days)
  puts "  #{days} business days from Jan 1: #{deadline}"
end

# Test business days between
puts "\nBusiness days between Jan 1 and Jan 31:"
puts "  #{calculator.business_days_between(Date.new(2024, 1, 1), Date.new(2024, 1, 31))}"

# Test next/previous business day
puts "\nNext business day after Jan 1 (holiday):"
puts "  #{calculator.next_business_day(Date.new(2024, 1, 1))}"
puts "Previous business day before Jan 7 (Sunday):"
puts "  #{calculator.previous_business_day(Date.new(2024, 1, 7))}"

# Recurring deadlines
puts "\nRecurring deadlines (monthly):"
start = Date.new(2024, 1, 15)
(0...6).each do |i|
  month = start.month + i
  year = start.year + (month - 1) / 12
  month = ((month - 1) % 12) + 1
  day = [start.day, Date.new(year, month, -1).day].min
  puts "  #{Date.new(year, month, day)}"
end

puts "\nPROJECT-COMPLETE"
