# جلسه ۳۴ — Fibers Demo
puts "=== Fibers ==="

# basic fiber
puts "\n--- Basic Fiber ---"
fiber = Fiber.new do
  puts "  Fiber started"
  Fiber.yield 1
  puts "  Fiber resumed"
  Fiber.yield 2
  puts "  Fiber finished"
  3
end

puts "Before resume"
puts "resume: #{fiber.resume.inspect}"
puts "After first resume"
puts "resume: #{fiber.resume.inspect}"
puts "After second resume"
puts "resume: #{fiber.resume.inspect}"

# fiber with parameters
puts "\n--- Fiber with Parameters ---"
fiber = Fiber.new do |a, b|
  sum = a + b
  Fiber.yield sum
  product = a * b
  product
end

puts "resume(3, 4): #{fiber.resume(3, 4)}"
puts "resume: #{fiber.resume}"

# fiber yielding multiple values
puts "\n--- Multiple Values ---"
fiber = Fiber.new do
  Fiber.yield [1, 2, 3]
  Fiber.yield "hello"
end

puts "resume: #{fiber.resume.inspect}"
puts "resume: #{fiber.resume}"

# custom generator
puts "\n--- Generator Pattern ---"
def generator
  Fiber.new do
    i = 0
    loop do
      Fiber.yield i
      i += 1
    end
  end
end

gen = generator
puts "gen: #{gen.resume}"
puts "gen: #{gen.resume}"
puts "gen: #{gen.resume}"

# fibonacci generator
puts "\n--- Fibonacci Generator ---"
def fibonacci_generator
  Fiber.new do
    a, b = 0, 1
    loop do
      Fiber.yield a
      a, b = b, a + b
    end
  end
end

fib = fibonacci_generator
10.times { puts "  #{fib.resume}" }

# cooperative multitasking
puts "\n--- Cooperative Multitasking ---"
fiber1 = Fiber.new do
  3.times do |i|
    puts "  Fiber1: #{i}"
    Fiber.yield
  end
end

fiber2 = Fiber.new do
  3.times do |i|
    puts "  Fiber2: #{i}"
    Fiber.yield
  end
end

puts "Interleaved execution:"
3.times do
  fiber1.resume
  fiber2.resume
end

# Fiber.alive?
puts "\n--- Fiber.alive? ---"
fiber = Fiber.new do
  Fiber.yield 1
  Fiber.yield 2
end

puts "alive? #{fiber.alive?}"
fiber.resume
puts "alive? #{fiber.alive?}"
fiber.resume
puts "alive? #{fiber.alive?}"

# Fiber.transfer — non-local transfer
puts "\n--- Fiber.transfer ---"
fiber1 = Fiber.new do
  puts "  Fiber1 start"
  # Fiber.yield doesn't work in transferred fibers
  # just let it finish
  puts "  Fiber1 end"
end

fiber2 = Fiber.new do
  puts "  Fiber2 start"
  fiber1.transfer
  puts "  Fiber2 end"
end

fiber2.resume

# Fiber-based enumerator
puts "\n--- FiberEnumerator ---"
class FiberEnumerator
  def initialize(&block)
    @fiber = Fiber.new(&block)
  end

  def next
    @fiber.resume
  rescue FiberError
    nil
  end
end

enum = FiberEnumerator.new do
  i = 0
  loop do
    Fiber.yield i
    i += 1
  end
end

5.times { puts "  #{enum.next}" }

# lazy range generator
puts "\n--- Lazy Range ---"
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
puts "lazy_range: #{gen.resume}"
puts "lazy_range: #{gen.resume}"
puts "lazy_range: #{gen.resume}"

# stateful iterator
puts "\n--- Stateful Iterator ---"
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

iter = StatefulIterator.new([1, 2, 3])
puts "iter: #{iter.next}"
puts "iter: #{iter.next}"
puts "iter: #{iter.next}"
puts "iter: #{iter.next}"

puts "\nSESSION34-OK"
