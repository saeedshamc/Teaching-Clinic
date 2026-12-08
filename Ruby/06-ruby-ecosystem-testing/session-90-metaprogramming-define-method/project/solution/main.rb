# پاسخ پروژه جلسه ۹۰ — Task DSL با define_method
puts "=== Task DSL Project ==="

class Task
  STATUSES = %i[pending in_progress done cancelled].freeze

  VALID_TRANSITIONS = {
    pending:     %i[in_progress cancelled],
    in_progress: %i[done cancelled],
    done:        [],
    cancelled:   %i[pending]
  }.freeze

  @dynamic_methods = []
  class << self
    attr_reader :dynamic_methods

    def method_added(name)
      s = name.to_s
      @dynamic_methods << name if s.start_with?("mark_as_") || s.end_with?("?")
    end
  end

  STATUSES.each do |status|
    define_method("#{status}?") do
      self.status == status
    end

    define_method("mark_as_#{status}") do
      current = self.status
      allowed = VALID_TRANSITIONS[current] || []
      if allowed.include?(status) || current == status
        self.status = status
        true
      else
        false
      end
    end
  end

  attr_accessor :status

  def initialize
    @status = :pending
  end

  def describe
    "Current: #{status}"
  end
end

t = Task.new
puts "Task created: #{t.inspect}"
puts "Marked as in_progress: #{t.mark_as_in_progress}"
puts "#{t.describe}"
puts "Pending?: #{t.pending?}"
puts "In progress?: #{t.in_progress?}"
puts "Done?: #{t.done?}"

puts "\n--- Invalid transitions ---"
t2 = Task.new
t2.mark_as_in_progress
t2.mark_as_done
puts "done→pending: #{t2.mark_as_pending} (should be false)"
puts "done→cancelled: #{t2.mark_as_cancelled} (should be false)"

puts "\nDynamic methods tracked: #{Task.dynamic_methods.inspect}"
puts "\nPROJECT-COMPLETE"
