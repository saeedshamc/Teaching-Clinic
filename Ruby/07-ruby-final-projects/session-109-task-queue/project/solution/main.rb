# پاسخ پروژه جلسه ۱۰۹ — Task Queue
require 'securerandom'
require 'json'

puts "=== Task Queue Project ==="

# Task
class Task
  attr_reader :id, :type, :payload, :priority, :created_at
  attr_accessor :attempts, :max_attempts, :status

  def initialize(type, payload = {}, priority = 0, max_attempts = 3)
    @id = SecureRandom.uuid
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

  def to_json
    JSON.generate(to_h)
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

# Priority Queue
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
      @queue.sort_by! { |t| -t.priority }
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

  def close
    @mutex.synchronize do
      @closed = true
      @condition.broadcast
    end
  end
end

# Retry Queue
class RetryQueue
  def initialize(base_delay = 1.0, max_delay = 60.0)
    @base_delay = base_delay
    @max_delay = max_delay
    @queue = []
    @mutex = Mutex.new
  end

  def schedule(task, error)
    delay = [@base_delay * (2 ** task.attempts), @max_delay].min
    @mutex.synchronize do
      @queue << { task: task, retry_at: Time.now + delay, error: error }
      @queue.sort_by! { |item| item[:retry_at] }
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
end

# Worker
class Worker
  attr_reader :id, :name

  def initialize(id, name = "worker-#{id}")
    @id = id
    @name = name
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
          task.execute { handler.call(task.payload) }
          @processed += 1
        rescue => e
          @failed += 1
          if task.retryable?
            retry_queue.schedule(task, e)
          else
            dead_letter.push(task, e)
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

# Task Queue
class TaskQueue
  attr_reader :queue, :retry_queue, :dead_letter, :workers, :handlers

  def initialize(worker_count = 3)
    @queue = PriorityQueue.new
    @retry_queue = RetryQueue.new
    @dead_letter = DeadLetterQueue.new
    @workers = []
    @handlers = {}
    @worker_count = worker_count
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
    @worker_count.times do |i|
      worker = Worker.new(i)
      worker.start(@queue, @retry_queue, @dead_letter, @handlers)
      @workers << worker
    end

    @retry_thread = Thread.new do
      while @running
        task = @retry_queue.next_ready
        if task
          @queue.push(task)
        else
          sleep [@retry_queue.wait_time, 0.5].min
          sleep 0.1 if @retry_queue.wait_time == 0
        end
      end
    end
  end

  def stop
    @running = false
    @workers.each(&:stop)
    @retry_thread&.kill
    @queue.close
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

# Demo
queue = TaskQueue.new(3)

queue.register_handler("process") do |payload|
  puts "  Processing #{payload[:item]}"
  { processed: payload[:item] }
end

queue.register_handler("fail") do |payload|
  raise "Intentional failure"
end

queue.start

queue.enqueue("process", { item: "A" }, 5)
queue.enqueue("process", { item: "B" }, 3)
queue.enqueue("fail", {}, 1, 2)
queue.enqueue("process", { item: "C" }, 4)

sleep 3

stats = queue.stats
puts "Pending: #{stats[:pending]}, Retrying: #{stats[:retrying]}, Dead: #{stats[:dead_letter]}"
stats[:workers].each_with_index do |w, i|
  puts "Worker #{i}: processed=#{w[:processed]}, failed=#{w[:failed]}"
end

queue.stop

puts "\nPROJECT-COMPLETE"
