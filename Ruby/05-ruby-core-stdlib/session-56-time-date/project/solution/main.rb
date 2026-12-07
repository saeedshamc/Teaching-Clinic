# پروژهٔ جلسه ۵۶ — Calendar Application Solution
require 'date'

puts "=== Calendar Application ==="

class CalendarEvent
  attr_reader :title, :date, :recurring, :recurrence_type

  def initialize(title, date, recurring = false, recurrence_type = nil)
    @title = title
    @date = date
    @recurring = recurring
    @recurrence_type = recurrence_type
  end

  def occurs_on?(check_date)
    return @date == check_date unless @recurring

    case @recurrence_type
    when :daily
      check_date >= @date
    when :weekly
      check_date >= @date && (check_date - @date).to_i % 7 == 0
    when :monthly
      check_date >= @date && check_date.day == @date.day
    when :yearly
      check_date >= @date && check_date.month == @date.month && check_date.day == @date.day
    else
      @date == check_date
    end
  end
end

class Calendar
  attr_reader :events

  def initialize
    @events = []
  end

  def add_event(title, date, recurring = false, recurrence_type = nil)
    @events << CalendarEvent.new(title, date, recurring, recurrence_type)
  end

  def events_on(date)
    @events.select { |e| e.occurs_on?(date) }
  end

  def events_in_range(start_date, end_date)
    @events.select do |e|
      (start_date..end_date).any? { |d| e.occurs_on?(d) }
    end
  end

  def upcoming_events(days = 7)
    today = Date.today
    end_date = today + days
    events_in_range(today, end_date)
  end
end

# Create calendar
calendar = Calendar.new

# Add events
calendar.add_event("New Year's Day", Date.new(2024, 1, 1), true, :yearly)
calendar.add_event("Weekly Team Meeting", Date.new(2024, 1, 8), true, :weekly)
calendar.add_event("Monthly Report", Date.new(2024, 1, 31), true, :monthly)
calendar.add_event("Birthday Party", Date.new(2024, 1, 20))
calendar.add_event("Conference", Date.new(2024, 1, 25))

# Test events
puts "Events on Jan 20, 2024:"
calendar.events_on(Date.new(2024, 1, 20)).each do |event|
  puts "  #{event.title}"
end

puts "\nEvents on Jan 8, 2024 (Monday):"
calendar.events_on(Date.new(2024, 1, 8)).each do |event|
  puts "  #{event.title}"
end

puts "\nEvents on Jan 15, 2024:"
calendar.events_on(Date.new(2024, 1, 15)).each do |event|
  puts "  #{event.title}"
end

puts "\nEvents in January 2024:"
calendar.events_in_range(Date.new(2024, 1, 1), Date.new(2024, 1, 31)).each do |event|
  puts "  #{event.title}"
end

# Business days
def business_days_between(start_date, end_date)
  count = 0
  current = start_date
  while current < end_date
    count += 1 if current.wday >= 1 && current.wday <= 5
    current += 1
  end
  count
end

puts "\nBusiness days in January 2024:"
puts "  #{business_days_between(Date.new(2024, 1, 1), Date.new(2024, 2, 1))}"

# Age calculation
def calculate_age(birth_date)
  today = Date.today
  age = today.year - birth_date.year
  birthday_passed = today.month > birth_date.month ||
                    (today.month == birth_date.month && today.day >= birth_date.day)
  age -= 1 unless birthday_passed
  age
end

puts "\nAge calculations:"
puts "  Born 1990-05-15: #{calculate_age(Date.new(1990, 5, 15))} years old"
puts "  Born 2000-01-01: #{calculate_age(Date.new(2000, 1, 1))} years old"

# Date formatting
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

puts "\nDate formatting:"
puts "  Short: #{format_date(Date.new(2024, 1, 15), :short)}"
puts "  Long: #{format_date(Date.new(2024, 1, 15), :long)}"
puts "  ISO: #{format_date(Date.new(2024, 1, 15), :iso)}"
puts "  US: #{format_date(Date.new(2024, 1, 15), :us)}"

# Date arithmetic
puts "\nDate arithmetic:"
d = Date.new(2024, 1, 15)
puts "  Today: #{d}"
puts "  +7 days: #{d + 7}"
puts "  +1 month: #{d >> 1}"
puts "  -1 month: #{d << 1}"
puts "  +1 year: #{d >> 12}"

puts "\nPROJECT-COMPLETE"
