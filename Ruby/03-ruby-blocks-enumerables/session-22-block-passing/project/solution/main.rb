# پروژهٔ جلسه ۲۲ — Block Framework Solution
puts "=== Block Framework ==="

# Block framework
class BlockFramework
  def self.with_logging(&block)
    puts "  [LOG] Before"
    result = yield
    puts "  [LOG] After"
    result
  end

  def self.transaction(&block)
    begin
      yield
      puts "  [TX] Committed"
    rescue => e
      puts "  [TX] Rolled back: #{e.message}"
    end
  end

  def self.retry(times = 3, &block)
    attempts = 0
    begin
      yield
    rescue => e
      attempts += 1
      retry if attempts < times
      raise
    end
  end

  def self.benchmark(&block)
    start = Time.now
    result = yield
    duration = (Time.now - start) * 1000
    puts "  [BENCH] #{duration.round(2)}ms"
    result
  end

  def self.maybe_yield
    if block_given?
      yield
    else
      "No block"
    end
  end
end

# Event emitter
class EventEmitter
  def initialize
    @callbacks = Hash.new { |h, k| h[k] = [] }
  end

  def on(event, &callback)
    @callbacks[event] << callback
  end

  def emit(event, *args)
    @callbacks[event].each { |cb| cb.call(*args) }
  end
end

# Test framework
puts "Block framework:"
result = BlockFramework.with_logging do
  puts "  Doing work..."
  "result"
end
puts "  Result: #{result}"

puts "\nTransaction:"
BlockFramework.transaction do
  puts "  Doing work..."
end

BlockFramework.transaction do
  puts "  Doing work..."
  raise "Error" if rand > 0.5
end

puts "\nBenchmark:"
BlockFramework.benchmark { sleep(0.1) }
BlockFramework.benchmark { (1..1000).sum }

puts "\nRetry:"
attempts = 0
BlockFramework.retry(3) do
  attempts += 1
  puts "  Attempt #{attempts}"
  raise "Fail" if attempts < 2
end

puts "\nMaybe yield:"
puts "  With block: #{BlockFramework.maybe_yield { "Has block" }}"
puts "  Without block: #{BlockFramework.maybe_yield}"

# Event emitter
puts "\nEvent emitter:"
emitter = EventEmitter.new
emitter.on(:save) { |data| puts "  Saved: #{data}" }
emitter.on(:save) { |data| puts "  Backup: #{data}" }
emitter.on(:error) { |msg| puts "  Error: #{msg}" }

emitter.emit(:save, "user_data")
emitter.emit(:error, "connection_failed")

puts "\nPROJECT-COMPLETE"
