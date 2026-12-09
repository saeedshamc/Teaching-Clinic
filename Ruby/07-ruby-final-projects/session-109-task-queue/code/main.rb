# جلسه ۱۰۹ — کد دمو: Distributed Task Queue
require 'thread'
require 'json'

puts "=== Distributed Task Queue ==="

# Task — واحد کار
class Task
  attr_reader :id, :type, :payload, :priority, :created_at
  attr_accessor :attempts, :max_attempts, :status

  def initialize(type, payload = {}, priority = 0, max_attempts = 3)
    @id = SecureRandom.uuid rescue rand(100000).to_s
    @type = type
    @payload = payload
    @priority = priority
    @created_at = Time.now
    @attempts = 0
    @max_attempts = max_attempts
    @status = :pending
  end

  def execute
    @attempts += 1
    @status = :running
    result = yield
    @status = :completed
    result
  rescue => e
    @status = :failed
    raise e
  end

  def retryable?
    @attempts < @max_attempts
  end

  def to_h
    {
      id: @id, type: @type, payload: @payload,
      priority: @priority, attempts: @attempts,
      max_attempts: @max_attempts, status: @status.to_s,
      created_at: @created_at.iso8601
    }
  end
end

# Priority Queue — thread-safe
class PriorityQueue
  def initialize
    @queue = []
    @mutex = Mutex.new
    @condition = ConditionVariable.new
    @closed = false
  end

  def push(task)
    @mutex.synchronize do
      @queue << task
      @queue.sort_by! { |t| -t.priority }  # higher priority first
      @condition.signal
    end
  end

  def pop(timeout = nil)
    @mutex.synchronize do
      loop do
        return nil if @closed && @queue.empty?
        return @queue.shift unless @queue.empty?
        if timeout
          @condition.wait(@mutex, timeout)
          return nil if @queue.empty?
        else
          @condition.wait(@mutex)
        end
      end
    end
  end

  def size
    @mutex.synchronize { @queue.size }
  end

  def empty?
    @mutex.synchronize { @queue.empty? }
  end

  def close
    @mutex.synchronize do
      @closed = true
      @condition.broadcast
    end
  end
end

# Retry Queue — exponential backoff
class RetryQueue
  def initialize(base_delay = 1.0, max_delay = 60.0)
    @base_delay = base_delay
    @max_delay = max_delay
    @queue = []
    @mutex = Mutex.new
    @condition = ConditionVariable.new
  end

  def schedule(task, error)
    delay = [@base_delay * (2 ** task.attempts), @max_delay].min
    @mutex.synchronize do
      @queue << { task: task, retry_at: Time.now + delay, error: error }
      @queue.sort_by! { |item| item[:retry_at] }
      @condition.signal
    end
    delay
  end

  def next_ready
    @mutex.synchronize do
      loop do
        return nil if @queue.empty?
        item = @queue.first
        return nil if item[:retry_at] > Time.now
        @queue.shift
        return item[:task]
      end
    end
  end

  def wait_time
    @mutex.synchronize do
      return 0 if @queue.empty?
      [@queue.first[:retry_at] - Time.now, 0].max
    end
  end

  def size
    @mutex.synchronize { @queue.size }
  end
end

# Dead Letter Queue
class DeadLetterQueue
  attr_reader :items

  def initialize
    @items = []
    @mutex = Mutex.new
  end

  def push(task, error)
    @mutex.synchronize do
      @items << { task: task, error: error.message, failed_at: Time.now }
    end
  end

  def size
    @mutex.synchronize { @items.size }
  end

  def each(&block)
    @mutex.synchronize { @items.each(&block) }
  end
end

# Worker — thread که task پردازش می‌کند
class Worker
  attr_reader :id, :name

  def initialize(id, name = "worker-#{id}")
    @id = id
    @name = name
    @thread = nil
    @running = false
    @processed = 0
    @failed = 0
  end

  def start(queue, retry_queue, dead_letter, handlers)
    @running = true
    @thread = Thread.new do
      while @running
        task = queue.pop(0.1)
        next unless task

        begin
          handler = handlers[task.type] || handlers[:default]
          raise "No handler for #{task.type}" unless handler

          result = task.execute { handler.call(task.payload) }
          @processed += 1
          puts "[#{@name}] Completed #{task.type} (attempt #{task.attempts})"
        rescue => e
          @failed += 1
          puts "[#{@name}] Failed #{task.type}: #{e.message} (attempt #{task.attempts}/#{task.max_attempts})"

          if task.retryable?
            delay = retry_queue.schedule(task, e)
            puts "[#{@name}] Retry in #{delay.round(1)}s"
          else
            dead_letter.push(task, e)
            puts "[#{@name}] Moved to dead-letter"
          end
        end
      end
    end
  end

  def stop
    @running = false
    @thread&.join(2)
  end

  def stats
    { processed: @processed, failed: @failed }
  end
end

# Task Queue — orchestrator
class TaskQueue
  attr_reader :queue, :retry_queue, :dead_letter, :workers, :handlers

  def initialize(worker_count = 3)
    @queue = PriorityQueue.new
    @retry_queue = RetryQueue.new
    @dead_letter = DeadLetterQueue.new
    @workers = []
    @handlers = {}
    @worker_count = worker_count
    @retry_thread = nil
    @running = false
  end

  def register_handler(type, &block)
    @handlers[type.to_s] = block
    @handlers[type.to_sym] = block
  end

  def enqueue(type, payload = {}, priority = 0, max_attempts = 3)
    task = Task.new(type, payload, priority, max_attempts)
    @queue.push(task)
    task
  end

  def start
    @running = true

    # Start workers
    @worker_count.times do |i|
      worker = Worker.new(i)
      worker.start(@queue, @retry_queue, @dead_letter, @handlers)
      @workers << worker
    end

    # Start retry processor
    @retry_thread = Thread.new do
      while @running
        task = @retry_queue.next_ready
        if task
          @queue.push(task)
        else
          sleep [@retry_queue.wait_time, 0.1].min
          sleep 0.1 if @retry_queue.wait_time == 0
        end
      end
    end

    puts "TaskQueue started with #{@worker_count} workers"
  end

  def stop
    @running = false
    @workers.each(&:stop)
    @retry_thread&.kill
    @queue.close
    puts "TaskQueue stopped"
  end

  def stats
    {
      pending: @queue.size,
      retrying: @retry_queue.size,
      dead_letter: @dead_letter.size,
      workers: @workers.map(&:stats)
    }
  end
end

# Demo handlers
def register_demo_handlers(queue)
  queue.register_handler("email") do |payload|
    puts "  Sending email to #{payload[:to]}: #{payload[:subject]}"
    sleep 0.1
    { sent: true }
  end

  queue.register_handler("report") do |payload|
    puts "  Generating report for #{payload[:user_id]}"
    sleep 0.2
    { generated: true }
  end

  queue.register_handler("failing") do |payload|
    raise "Simulated failure"
  end
end

# Demo
puts "\n--- Starting TaskQueue ---"
queue = TaskQueue.new(3)
register_demo_handlers(queue)
queue.start

puts "\n--- Enqueuing tasks ---"
queue.enqueue("email", { to: "user@example.com", subject: "Welcome" }, 5)
queue.enqueue("report", { user_id: 123 }, 3)
queue.enqueue("failing", {}, 1, 2)
queue.enqueue("email", { to: "admin@example.com", subject: "Alert" }, 4)
queue.enqueue("report", { user_id: 456 }, 2)

puts "\n--- Waiting for processing ---"
sleep 5

puts "\n--- Stats ---"
stats = queue.stats
puts "Pending: #{stats[:pending]}"
puts "Retrying: #{stats[:retrying]}"
puts "Dead letter: #{stats[:dead_letter]}"
puts "Workers:"
stats[:workers].each_with_index do |w, i|
  puts "  Worker #{i}: processed=#{w[:processed]}, failed=#{w[:failed]}"
end

puts "\n--- Dead letter contents ---"
queue.dead_letter.each do |item|
  puts "  Task #{item[:task].id}: #{item[:task].type} - #{item[:error]}"
end

queue.stop

puts "\nTASK QUEUE OK"
