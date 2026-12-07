# جلسه ۵۹ — Time advanced Demo
require 'time'

puts "=== Time advanced ==="

# Time methods
puts "\n--- Time Methods ---"
now = Time.now
puts "year: #{now.year}"
puts "month: #{now.month}"
puts "day: #{now.day}"
puts "hour: #{now.hour}"
puts "min: #{now.min}"
puts "sec: #{now.sec}"
puts "usec: #{now.usec}"
puts "wday: #{now.wday}"
puts "yday: #{now.yday}"
puts "zone: #{now.zone}"
puts "utc_offset: #{now.utc_offset}"
puts "dst?: #{now.dst?}"

# Time has no setters — construct a new Time instead
t = Time.new(2024, 1, 15, 10, 30, 45)
puts "\nnew time variants:"
puts "  +1 year: #{Time.new(t.year + 1, t.month, t.day, t.hour, t.min, t.sec)}"
puts "  June: #{Time.new(t.year, 6, t.day, t.hour, t.min, t.sec)}"
puts "  day 20: #{Time.new(t.year, t.month, 20, t.hour, t.min, t.sec)}"
puts "  15:00: #{Time.new(t.year, t.month, t.day, 15, t.min, t.sec)}"

# Time parsing
puts "\n--- Time Parsing ---"
t = Time.parse("2024-01-15 10:30:45")
puts "parse: #{t}"

t = Time.parse("January 15, 2024 10:30 AM")
puts "parse long: #{t}"

t = Time.iso8601("2024-01-15T10:30:45Z")
puts "iso8601 Z: #{t}"

t = Time.iso8601("2024-01-15T10:30:45+03:30")
puts "iso8601 +03:30: #{t}"

t = Time.rfc2822("Mon, 15 Jan 2024 10:30:45 +0330")
puts "rfc2822: #{t}"

# Time formatting
puts "\n--- Time Formatting ---"
now = Time.now
puts "strftime %Y-%m-%d: #{now.strftime("%Y-%m-%d")}"
puts "strftime %H:%M:%S: #{now.strftime("%H:%M:%S")}"
puts "strftime %I:%M %p: #{now.strftime("%I:%M %p")}"
puts "strftime %A, %B %d, %Y: #{now.strftime("%A, %B %d, %Y")}"
puts "strftime %d/%m/%Y: #{now.strftime("%d/%m/%Y")}"
puts "strftime %m/%d/%Y: #{now.strftime("%m/%d/%Y")}"
puts "strftime %Y-%m-%dT%H:%M:%S%z: #{now.strftime("%Y-%m-%dT%H:%M:%S%z")}"
puts "strftime %s: #{now.strftime("%s")}"
puts "strftime %j: #{now.strftime("%j")}"
puts "strftime %U: #{now.strftime("%U")}"
puts "strftime %W: #{now.strftime("%W")}"

def format_time(time, format = :default)
  case format
  when :iso8601
    time.strftime("%Y-%m-%dT%H:%M:%S%z")
  when :rfc2822
    time.rfc2822
  when :short
    time.strftime("%m/%d/%Y %I:%M %p")
  when :long
    time.strftime("%A, %B %d, %Y at %I:%M %p")
  when :time_only
    time.strftime("%H:%M:%S")
  when :date_only
    time.strftime("%Y-%m-%d")
  else
    time.to_s
  end
end

puts "format iso8601: #{format_time(now, :iso8601)}"
puts "format rfc2822: #{format_time(now, :rfc2822)}"
puts "format short: #{format_time(now, :short)}"
puts "format long: #{format_time(now, :long)}"
puts "format time_only: #{format_time(now, :time_only)}"
puts "format date_only: #{format_time(now, :date_only)}"

# Time zones و DST
puts "\n--- Time Zones و DST ---"
t = Time.now.utc
puts "utc zone: #{t.zone}"
t = Time.now
puts "local zone: #{t.zone}"
t = Time.now.getlocal("+03:30")
puts "getlocal(+03:30): #{t}"

t = Time.new(2024, 7, 15)
puts "July dst?: #{t.dst?}"
t = Time.new(2024, 1, 15)
puts "Jan dst?: #{t.dst?}"

# Time comparisons و sorting
puts "\n--- Time Comparisons و Sorting ---"
times = [
  Time.new(2024, 1, 15, 10, 30),
  Time.new(2024, 1, 15, 9, 15),
  Time.new(2024, 1, 15, 11, 45),
  Time.new(2024, 1, 14, 23, 59)
]

puts "times[0] < times[1]: #{times[0] < times[1]}"
puts "times[0] > times[1]: #{times[0] > times[1]}"
puts "times[0] == times[1]: #{times[0] == times[1]}"

sorted = times.sort
puts "sorted: #{sorted.map { |t| t.strftime("%H:%M") }.inspect}"

sorted_by_hour = times.sort_by(&:hour)
puts "sorted by hour: #{sorted_by_hour.map { |t| t.strftime("%m-%d %H:%M") }.inspect}"

puts "min: #{times.min.strftime("%H:%M")}"
puts "max: #{times.max.strftime("%H:%M")}"

# Time ranges و durations
puts "\n--- Time Ranges و Durations ---"
start_time = Time.new(2024, 1, 15, 9, 0)
end_time = Time.new(2024, 1, 15, 17, 0)
puts "Start: #{start_time.strftime("%H:%M")}"
puts "End: #{end_time.strftime("%H:%M")}"
puts "Duration: #{(end_time - start_time) / 3600} hours"

def duration(seconds)
  hours = seconds / 3600
  minutes = (seconds % 3600) / 60
  secs = seconds % 60

  if hours > 0
    "#{hours}h #{minutes}m #{secs}s"
  elsif minutes > 0
    "#{minutes}m #{secs}s"
  else
    "#{secs}s"
  end
end

puts "duration(3661): #{duration(3661)}"
puts "duration(125): #{duration(125)}"
puts "duration(45): #{duration(45)}"

# Practical scheduling
puts "\n--- Practical Scheduling ---"
class Reminder
  attr_reader :message, :time, :recurring

  def initialize(message, time, recurring = nil)
    @message = message
    @time = time
    @recurring = recurring
  end

  def due?(now = Time.now)
    return false if now < @time

    case @recurring
    when :daily
      now.hour == @time.hour && now.min == @time.min
    when :weekly
      now.wday == @time.wday && now.hour == @time.hour && now.min == @time.min
    when :monthly
      now.day == @time.day && now.hour == @time.hour && now.min == @time.min
    else
      now >= @time
    end
  end

  def next_occurrence(from = Time.now)
    return @time if @time > from

    case @recurring
    when :daily
      next_day = from + 86400
      Time.new(next_day.year, next_day.month, next_day.day, @time.hour, @time.min)
    when :weekly
      days_ahead = (@time.wday - from.wday) % 7
      days_ahead = 7 if days_ahead == 0
      next_week = from + (days_ahead * 86400)
      Time.new(next_week.year, next_week.month, next_week.day, @time.hour, @time.min)
    when :monthly
      next_month = from >> 1
      Time.new(next_month.year, next_month.month, @time.day, @time.hour, @time.min)
    else
      @time
    end
  end
end

reminder = Reminder.new("Take medicine", Time.new(2024, 1, 15, 9, 0), :daily)
puts "Reminder: #{reminder.message} at #{reminder.time.strftime("%H:%M")}"
puts "Due?: #{reminder.due?}"
puts "Next: #{reminder.next_occurrence.strftime("%Y-%m-%d %H:%M")}"

puts "\nSESSION59-OK"
