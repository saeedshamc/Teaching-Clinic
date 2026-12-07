# پروژهٔ جلسه ۳۴ — Fiber Task Scheduler Solution
puts "=== Fiber Task Scheduler ==="

# Fiber task scheduler
class FiberTaskScheduler
  def initialize
    @tasks = []
  end

  def add_task(&block)
    @tasks << Fiber.new(&block)
  end

  def run_once
    @tasks.each do |task|
      task.resume if task.alive?
    rescue FiberError
      # task finished
    end
  end

  def run_all(iterations = 10)
    iterations.times do
      run_once
    end
  end
end

# Generator-based tasks
def counter_task(name, max)
  Fiber.new do
    i = 0
    while i < max
      puts "  #{name}: #{i}"
      i += 1
      Fiber.yield
    end
    puts "  #{name}: done"
  end
end

# Test scheduler
puts "Cooperative task scheduling:"
scheduler = FiberTaskScheduler.new
scheduler.add_task { counter_task("Task1", 5).resume }
scheduler.add_task { counter_task("Task2", 5).resume }
scheduler.add_task { counter_task("Task3", 5).resume }

# Actually, let's create fibers directly
puts "\nDirect fiber scheduling:"
fiber1 = Fiber.new do
  5.times do |i|
    puts "  Fiber1: #{i}"
    Fiber.yield
  end
  puts "  Fiber1: done"
end

fiber2 = Fiber.new do
  5.times do |i|
    puts "  Fiber2: #{i}"
    Fiber.yield
  end
  puts "  Fiber2: done"
end

fiber3 = Fiber.new do
  5.times do |i|
    puts "  Fiber3: #{i}"
    Fiber.yield
  end
  puts "  Fiber3: done"
end

5.times do
  fiber1.resume if fiber1.alive?
  fiber2.resume if fiber2.alive?
  fiber3.resume if fiber3.alive?
end

# Generator pattern
puts "\nGenerator pattern:"
def lazy_range(start, step = 1)
  Fiber.new do
    current = start
    loop do
      Fiber.yield current
      current += step
    end
  end
end

gen = lazy_range(10, 2)
5.times { puts "  #{gen.resume}" }

# Stateful iterator
puts "\nStateful iterator:"
class StatefulIterator
  def initialize(collection)
    @collection = collection
    @index = 0
    @fiber = Fiber.new do
      loop do
        if @index < @collection.length
          Fiber.yield @collection[@index]
          @index += 1
        else
          break
        end
      end
    end
  end

  def next
    @fiber.resume
  rescue FiberError
    nil
  end
end

iter = StatefulIterator.new(["a", "b", "c"])
puts "  #{iter.next}"
puts "  #{iter.next}"
puts "  #{iter.next}"
puts "  #{iter.next}"

puts "\nPROJECT-COMPLETE"
