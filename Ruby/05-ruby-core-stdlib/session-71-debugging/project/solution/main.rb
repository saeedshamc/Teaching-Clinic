# پروژهٔ جلسه ۷۱ — Debugging Toolkit Solution
require 'logger'

puts "=== Debugging Toolkit ==="

# Custom Logger
class DebugLogger
  LEVELS = { debug: 0, info: 1, warn: 2, error: 3, fatal: 4 }.freeze

  def initialize(level = :debug, io = $stdout)
    @level = LEVELS[level] || LEVELS[:debug]
    @io = io
    @context = {}
  end

  def with_context(context)
    old_context = @context
    @context = @context.merge(context)
    yield
  ensure
    @context = old_context
  end

  def debug(message)
    log(:debug, message)
  end

  def info(message)
    log(:info, message)
  end

  def warn(message)
    log(:warn, message)
  end

  def error(message)
    log(:error, message)
  end

  def fatal(message)
    log(:fatal, message)
  end

  private

  def log(level, message)
    return if LEVELS[level] < @level

    timestamp = Time.now.strftime("%Y-%m-%d %H:%M:%S.%L")
    context_str = @context.any? ? " [#{@context.map { |k, v| "#{k}=#{v}" }.join(", ")}]" : ""
    puts "[#{timestamp}] #{level.to_s.upcase}#{context_str}: #{message}"
  end
end

# TracePoint Tracer
class Tracer
  attr_reader :events

  def initialize
    @events = []
    @enabled = false
  end

  def trace(events = [:call, :return, :line], &block)
    @events = []
    @enabled = true

    trace_point = TracePoint.new(*events) do |tp|
      next unless @enabled

      @events << {
        event: tp.event,
        method: tp.method_id,
        class: tp.self.class.name,
        line: tp.lineno,
        path: tp.path,
        time: Time.now
      }
    end

    trace_point.enable
    block.call
    trace_point.disable
    @enabled = false

    @events
  end

  def method_calls
    @events.select { |e| e[:event] == :call }
  end

  def returns
    @events.select { |e| e[:event] == :return }
  end

  def lines
    @events.select { |e| e[:event] == :line }
  end

  def report
    puts "Trace Report:"
    puts "  Total events: #{@events.size}"
    puts "  Method calls: #{method_calls.size}"
    puts "  Returns: #{returns.size}"
    puts "  Lines: #{lines.size}"

    puts "\nTop methods:"
    method_calls.group_by { |e| "#{e[:class]}##{e[:method]}" }
                  .sort_by { |_, events| -events.size }
                  .first(5)
                  .each do |method, events|
      puts "  #{method}: #{events.size} calls"
    end
  end
end

# Breakpoint Manager
class BreakpointManager
  attr_reader :breakpoints

  def initialize
    @breakpoints = []
  end

  def add(file, line, condition = nil)
    @breakpoints << { file: file, line: line, condition: condition, enabled: true }
  end

  def remove(file, line)
    @breakpoints.reject! { |bp| bp[:file] == file && bp[:line] == line }
  end

  def enable(file, line)
    bp = find(file, line)
    bp[:enabled] = true if bp
  end

  def disable(file, line)
    bp = find(file, line)
    bp[:enabled] = false if bp
  end

  def hit?(file, line, binding = nil)
    bp = @breakpoints.find { |b| b[:file] == file && b[:line] == line && b[:enabled] }
    return false unless bp

    if bp[:condition]
      eval(bp[:condition], binding) if binding
    else
      true
    end
  end

  def list
    @breakpoints.each do |bp|
      status = bp[:enabled] ? "enabled" : "disabled"
      condition = bp[:condition] ? " if #{bp[:condition]}" : ""
      puts "  #{bp[:file]}:#{bp[:line]} (#{status})#{condition}"
    end
  end

  private

  def find(file, line)
    @breakpoints.find { |bp| bp[:file] == file && bp[:line] == line }
  end
end

# Variable Inspector
class VariableInspector
  def initialize(binding)
    @binding = binding
  end

  def locals
    @binding.local_variables.map do |var|
      { name: var, value: @binding.local_variable_get(var) }
    end
  end

  def instance_variables
    @binding.receiver.instance_variables.map do |var|
      { name: var, value: @binding.receiver.instance_variable_get(var) }
    end
  end

  def methods
    @binding.receiver.methods.sort
  end

  def inspect_variable(name)
    @binding.local_variable_get(name)
  rescue NameError
    @binding.receiver.instance_variable_get(name)
  rescue NameError
    "Variable not found: #{name}"
  end

  def report
    puts "Local Variables:"
    locals.each do |var|
      puts "  #{var[:name]} = #{var[:value].inspect}"
    end

    puts "\nInstance Variables:"
    instance_variables.each do |var|
      puts "  #{var[:name]} = #{var[:value].inspect}"
    end
  end
end

# Performance Timer
class PerformanceTimer
  attr_reader :measurements

  def initialize
    @measurements = []
    @timers = {}
  end

  def start(name)
    @timers[name] = Time.now
  end

  def stop(name)
    return unless @timers[name]

    elapsed = Time.now - @timers[name]
    @measurements << { name: name, elapsed: elapsed, timestamp: Time.now }
    @timers.delete(name)
    elapsed
  end

  def measure(name)
    start(name)
    yield
    stop(name)
  end

  def report
    puts "Performance Report:"
    @measurements.group_by { |m| m[:name] }.each do |name, measurements|
      avg = measurements.sum { |m| m[:elapsed] } / measurements.size
      min = measurements.map { |m| m[:elapsed] }.min
      max = measurements.map { |m| m[:elapsed] }.max

      puts "  #{name}:"
      puts "    Count: #{measurements.size}"
      puts "    Avg: #{avg.round(4)}s"
      puts "    Min: #{min.round(4)}s"
      puts "    Max: #{max.round(4)}s"
    end
  end
end

# Error Reporter
class ErrorReporter
  attr_reader :errors

  def initialize
    @errors = []
  end

  def report(exception, context = {})
    @errors << {
      timestamp: Time.now,
      exception_class: exception.class.name,
      message: exception.message,
      backtrace: exception.backtrace&.first(10),
      context: context
    }
  end

  def recent(limit = 10)
    @errors.last(limit)
  end

  def by_class(class_name)
    @errors.select { |e| e[:exception_class] == class_name }
  end

  def summary
    puts "Error Summary:"
    puts "  Total errors: #{@errors.size}"

    puts "  By class:"
    @errors.group_by { |e| e[:exception_class] }
           .sort_by { |_, errors| -errors.size }
           .each do |class_name, errors|
      puts "    #{class_name}: #{errors.size}"
    end
  end
end

# Test toolkit
puts "=== Debugging Toolkit ==="

# Test logger
puts "\n--- Logger ---"
logger = DebugLogger.new(:debug)
logger.with_context({ user_id: 1, session: "abc" }) do
  logger.debug("Processing request")
  logger.info("Request completed")
end
logger.warn("Potential issue")
logger.error("Something failed")

# Test tracer
puts "\n--- Tracer ---"
tracer = Tracer.new

def sample_function(x, y)
  x + y
end

def sample_method
  sample_function(10, 20)
end

events = tracer.trace([:call, :return]) do
  sample_method
end

puts "Captured #{events.size} events"
tracer.report

# Test breakpoints
puts "\n--- Breakpoints ---"
bp_manager = BreakpointManager.new
bp_manager.add(__FILE__, __LINE__ + 5, "x > 10")
bp_manager.add(__FILE__, __LINE__ + 10)
bp_manager.list

# Test variable inspector
puts "\n--- Variable Inspector ---"
test_var = "test value"
@test_var = "test instance var"

inspector = VariableInspector.new(binding)
inspector.report

# Test performance timer
puts "\n--- Performance Timer ---"
timer = PerformanceTimer.new

timer.measure("sleep 0.01") { sleep 0.01 }
timer.measure("array sum") { (1..1000).to_a.sum }
timer.measure("string concat") { "a" * 10000 }
timer.measure("sleep 0.01") { sleep 0.01 }

timer.report

# Test error reporter
puts "\n--- Error Reporter ---"
reporter = ErrorReporter.new

begin
  raise ArgumentError, "Invalid argument"
rescue => e
  reporter.report(e, { context: "test" })
end

begin
  1 / 0
rescue => e
  reporter.report(e, { context: "division" })
end

reporter.summary
puts "Recent errors: #{reporter.recent.size}"

puts "\nPROJECT-COMPLETE"
