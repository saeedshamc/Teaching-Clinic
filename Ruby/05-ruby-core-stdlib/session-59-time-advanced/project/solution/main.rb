# پروژهٔ جلسه ۵۹ — Meeting Scheduler Solution
require 'time'
require 'date'

puts "=== Meeting Scheduler ==="

class Meeting
  attr_reader :title, :start_time, :end_time, :attendees, :recurring

  def initialize(title, start_time, end_time, attendees = [], recurring = nil)
    @title = title
    @start_time = start_time
    @end_time = end_time
    @attendees = attendees
    @recurring = recurring
  end

  def duration
    @end_time - @start_time
  end

  def duration_minutes
    duration / 60
  end

  def overlaps?(other)
    @start_time < other.end_time && other.start_time < @end_time
  end

  def conflicts_with?(other)
    @attendees.any? { |a| other.attendees.include?(a) } && overlaps?(other)
  end

  def next_occurrence(from = Time.now)
    return @start_time if @start_time > from

    case @recurring
    when :daily
      days_ahead = 1
      next_day = from + (days_ahead * 86400)
      Time.new(next_day.year, next_day.month, next_day.day, @start_time.hour, @start_time.min)
    when :weekly
      days_ahead = (@start_time.wday - from.wday) % 7
      days_ahead = 7 if days_ahead == 0
      next_week = from + (days_ahead * 86400)
      Time.new(next_week.year, next_week.month, next_week.day, @start_time.hour, @start_time.min)
    else
      @start_time
    end
  end
end

class Scheduler
  attr_reader :meetings

  def initialize
    @meetings = []
  end

  def schedule(title, start_time, duration_minutes, attendees = [], recurring = nil)
    end_time = start_time + (duration_minutes * 60)
    meeting = Meeting.new(title, start_time, end_time, attendees, recurring)

    conflicts = @meetings.select { |m| meeting.conflicts_with?(m) }
    if conflicts.any?
      puts "Warning: Conflicts with #{conflicts.map(&:title).join(", ")}"
      return nil
    end

    @meetings << meeting
    meeting
  end

  def meetings_on(date)
    @meetings.select do |m|
      m.start_time.year == date.year &&
      m.start_time.month == date.month &&
      m.start_time.day == date.day
    end
  end

  def meetings_for_attendee(name)
    @meetings.select { |m| m.attendees.include?(name) }
  end

  def upcoming_meetings(days = 7)
    today = Time.now
    end_date = today + (days * 86400)
    @meetings.select { |m| m.start_time >= today && m.start_time <= end_date }
  end

  def conflicts
    conflicts = []
    @meetings.combination(2) do |m1, m2|
      conflicts << [m1, m2] if m1.overlaps?(m2)
    end
    conflicts
  end
end

# Create scheduler
scheduler = Scheduler.new

# Schedule meetings
scheduler.schedule(
  "Team Standup",
  Time.new(2024, 1, 15, 9, 0),
  30,
  ["Alice", "Bob", "Charlie"],
  :daily
)

scheduler.schedule(
  "Project Review",
  Time.new(2024, 1, 15, 14, 0),
  60,
  ["Alice", "David"],
  :weekly
)

scheduler.schedule(
  "Client Call",
  Time.new(2024, 1, 16, 10, 0),
  45,
  ["Bob", "Eve"]
)

# Test scheduling
puts "Meetings on Jan 15:"
scheduler.meetings_on(Date.new(2024, 1, 15)).each do |m|
  puts "  #{m.title}: #{m.start_time.strftime("%H:%M")} - #{m.end_time.strftime("%H:%M")}"
end

puts "\nMeetings for Alice:"
scheduler.meetings_for_attendee("Alice").each do |m|
  puts "  #{m.title} on #{m.start_time.strftime("%Y-%m-%d %H:%M")}"
end

puts "\nUpcoming meetings:"
scheduler.upcoming_meetings(7).each do |m|
  puts "  #{m.title}: #{m.start_time.strftime("%Y-%m-%d %H:%M")}"
end

puts "\nConflicts: #{scheduler.conflicts.size}"

# Time parsing
puts "\nTime parsing:"
times = [
  "2024-01-15 10:30:45",
  "January 15, 2024 2:30 PM",
  "15/01/2024 14:30",
  "2024-01-15T10:30:45Z"
]

times.each do |time_str|
  t = Time.parse(time_str)
  puts "  '#{time_str}' => #{t.strftime("%Y-%m-%d %H:%M:%S")}"
end

# Duration formatting
def format_duration(seconds)
  hours = seconds / 3600
  minutes = (seconds % 3600) / 60
  secs = seconds % 60

  parts = []
  parts << "#{hours}h" if hours > 0
  parts << "#{minutes}m" if minutes > 0
  parts << "#{secs}s" if secs > 0 || parts.empty?
  parts.join(" ")
end

puts "\nDuration formatting:"
puts "  3661s => #{format_duration(3661)}"
puts "  125s => #{format_duration(125)}"
puts "  45s => #{format_duration(45)}"
puts "  3600s => #{format_duration(3600)}"

puts "\nPROJECT-COMPLETE"
