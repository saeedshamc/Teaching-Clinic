# پروژهٔ جلسه ۷۰ — Performance Analyzer Solution
require 'benchmark'
require 'benchmark/ips'
require 'objspace'

puts "=== Performance Analyzer ==="

class PerformanceAnalyzer
  attr_reader :results, :memory_snapshots

  def initialize
    @results = []
    @memory_snapshots = []
  end

  def benchmark(name, &block)
    result = Benchmark.measure(&block)
    @results << {
      name: name,
      real: result.real,
      user: result.utime,
      system: result.stime,
      total: result.total
    }
    result
  end

  def benchmark_ips(name, &block)
    Benchmark.ips do |x|
      x.report(name, &block)
    end
  end

  def memory_snapshot(label = "snapshot")
    snapshot = {
      label: label,
      timestamp: Time.now,
      heap_live_slots: GC.stat[:heap_live_slots],
      heap_free_slots: GC.stat[:heap_free_slots],
      heap_allocated_pages: GC.stat[:heap_allocated_pages],
      total_objects: ObjectSpace.count_objects[:TOTAL],
      object_counts: object_type_counts
    }
    @memory_snapshots << snapshot
    snapshot
  end

  def object_type_counts
    counts = Hash.new(0)
    ObjectSpace.each_object do |obj|
      counts[obj.class] += 1
    end
    counts
  end

  def measure_memory_allocation(label, &block)
    before = GC.stat[:heap_live_slots]
    block.call
    GC.start
    after = GC.stat[:heap_live_slots]

    {
      label: label,
      allocated: after - before,
      before: before,
      after: after
    }
  end

  def compare_operations(operations)
    results = operations.map do |name, block|
      benchmark(name, &block)
      { name: name, real: @results.last[:real] }
    end

    results.sort_by { |r| r[:real] }
  end

  def report
    puts "\n" + "=" * 60
    puts "Performance Report".center(60)
    puts "=" * 60

    puts "\nBenchmark Results:"
    @results.each do |result|
      puts "  #{result[:name]}:"
      puts "    Real: #{result[:real].round(4)}s"
      puts "    User: #{result[:user].round(4)}s"
      puts "    System: #{result[:system].round(4)}s"
      puts "    Total: #{result[:total].round(4)}s"
    end

    puts "\nMemory Snapshots:"
    @memory_snapshots.each do |snapshot|
      puts "  #{snapshot[:label]} (#{snapshot[:timestamp].strftime("%H:%M:%S")}):"
      puts "    Live slots: #{snapshot[:heap_live_slots]}"
      puts "    Free slots: #{snapshot[:heap_free_slots]}"
      puts "    Total objects: #{snapshot[:total_objects]}"
    end

    puts "\nGC Statistics:"
    gc_stat = GC.stat
    puts "  Count: #{gc_stat[:count]}"
    puts "  Heap allocated pages: #{gc_stat[:heap_allocated_pages]}"
    puts "  Heap live slots: #{gc_stat[:heap_live_slots]}"
    puts "  Heap free slots: #{gc_stat[:heap_free_slots]}"
  end

  def optimization_suggestions
    suggestions = []

    # Check for large object counts
    object_counts = object_type_counts
    large_counts = object_counts.select { |_, count| count > 10000 }

    if large_counts.any?
      suggestions << "Large object counts detected: #{large_counts.keys.join(", ")}"
      suggestions << "Consider using more efficient data structures"
    end

    # Check GC pressure
    if GC.stat[:count] > 100
      suggestions << "High GC count (#{GC.stat[:count]}). Consider reducing allocations"
    end

    # Check heap fragmentation
    if GC.stat[:heap_free_slots] > GC.stat[:heap_live_slots] * 0.5
      suggestions << "High heap fragmentation. Consider GC.compact"
    end

    suggestions
  end
end

# Test analyzer
analyzer = PerformanceAnalyzer.new

puts "=== Performance Analyzer ==="

# Take initial snapshot
analyzer.memory_snapshot("initial")

# Benchmark various operations
puts "\nBenchmarking operations..."

analyzer.benchmark("array sum") do
  (1..10000).to_a.sum
end

analyzer.benchmark("array reduce") do
  (1..10000).to_a.reduce(0) { |sum, n| sum + n }
end

analyzer.benchmark("string concat") do
  "a" * 100000
end

analyzer.benchmark("hash creation") do
  (1..1000).map { |i| [i, i * 2] }.to_h
end

analyzer.benchmark("sort array") do
  (1..1000).to_a.shuffle.sort
end

# Memory allocation tests
puts "\nMemory allocation tests..."

allocation1 = analyzer.measure_memory_allocation("array allocation") do
  1000.times { [1, 2, 3] }
end

puts "Array allocation: #{allocation1[:allocated]} slots"

allocation2 = analyzer.measure_memory_allocation("hash allocation") do
  1000.times { { a: 1, b: 2 } }
end

puts "Hash allocation: #{allocation2[:allocated]} slots"

allocation3 = analyzer.measure_memory_allocation("string allocation") do
  1000.times { "hello" * 10 }
end

puts "String allocation: #{allocation3[:allocated]} slots"

# Take final snapshot
analyzer.memory_snapshot("final")

# Generate report
analyzer.report

# Optimization suggestions
puts "\nOptimization Suggestions:"
suggestions = analyzer.optimization_suggestions
if suggestions.empty?
  puts "  No issues detected"
else
  suggestions.each { |s| puts "  - #{s}" }
end

# IPS comparison
puts "\nIPS Comparison:"
Benchmark.ips do |x|
  x.report("sum") { (1..1000).to_a.sum }
  x.report("reduce") { (1..1000).to_a.reduce(0) { |s, n| s + n } }
  x.compare!
end

puts "\nPROJECT-COMPLETE"
