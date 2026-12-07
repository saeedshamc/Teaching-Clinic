# پروژهٔ جلسه ۱۴ — Block Framework Solution
puts "=== Block Framework ==="

# Block framework class
class BlockFramework
  def self.transaction(&block)
    begin
      yield
      puts "  Transaction committed"
    rescue => e
      puts "  Transaction rolled back: #{e.message}"
    end
  end

  def self.with_resource(resource)
    yield resource
  ensure
    resource.close if resource.respond_to?(:close)
  end

  def self.benchmark(label, &block)
    start = Time.now
    result = block.call
    duration = (Time.now - start) * 1000
    puts "  #{label}: #{duration.round(2)}ms"
    result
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
end

# Custom iterator
class Playlist
  include Enumerable

  def initialize
    @songs = ["Song A", "Song B", "Song C", "Song D"]
  end

  def each
    @songs.each { |song| yield song }
  end
end

playlist = Playlist.new
puts "Playlist:"
playlist.each { |song| puts "  #{song}" }
puts "Map: #{playlist.map { |s| s.upcase }.inspect}"
puts "Select: #{playlist.select { |s| s.include?('A') }.inspect}"

# Resource management
puts "\nResource management:"
BlockFramework.with_resource(File.open("test.txt", "w")) do |f|
  f.puts "Hello from block"
  puts "  File written"
end
File.delete("test.txt") if File.exist?("test.txt")

# Transaction
puts "\nTransactions:"
BlockFramework.transaction do
  puts "  Doing work..."
  raise "Error" if rand > 0.5
end

BlockFramework.transaction do
  puts "  Doing work..."
end

# Benchmark
puts "\nBenchmark:"
BlockFramework.benchmark("Sleep 0.1") { sleep(0.1) }
BlockFramework.benchmark("Array sum") { (1..1000).sum }
BlockFramework.benchmark("String ops") { "hello" * 1000 }

# Retry
puts "\nRetry:"
attempts = 0
BlockFramework.retry(3) do
  attempts += 1
  puts "  Attempt #{attempts}"
  raise "Fail" if attempts < 2
  puts "  Success!"
end

puts "\nPROJECT-COMPLETE"
