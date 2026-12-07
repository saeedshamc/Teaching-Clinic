# پروژهٔ جلسه ۵۸ — Persistent Cache Solution
require 'time'

puts "=== Persistent Cache ==="

class CacheEntry
  attr_reader :key, :value, :created_at, :accessed_at, :ttl

  def initialize(key, value, ttl = nil)
    @key = key
    @value = value
    @created_at = Time.now
    @accessed_at = @created_at
    @ttl = ttl
  end

  def expired?
    return false unless @ttl
    Time.now - @created_at > @ttl
  end

  def touch
    @accessed_at = Time.now
  end

  def age
    Time.now - @created_at
  end
end

class PersistentCache
  attr_reader :file_path, :max_size

  def initialize(file_path, max_size = 1000)
    @file_path = file_path
    @max_size = max_size
    @store = {}
    @stats = { hits: 0, misses: 0, sets: 0, deletes: 0 }
    load
  end

  def get(key)
    entry = @store[key]
    return nil unless entry

    if entry.expired?
      delete(key)
      @stats[:misses] += 1
      return nil
    end

    entry.touch
    @stats[:hits] += 1
    Marshal.load(entry.value)
  end

  def set(key, value, ttl = nil)
    evict_if_needed

    serialized = Marshal.dump(value)
    @store[key] = CacheEntry.new(key, serialized, ttl)
    @stats[:sets] += 1
    save
  end

  def delete(key)
    @store.delete(key)
    @stats[:deletes] += 1
    save
  end

  def clear
    @store.clear
    save
  end

  def size
    @store.size
  end

  def stats
    @stats.merge(size: size)
  end

  private

  def evict_if_needed
    return if @store.size < @max_size

    # LRU eviction — remove least recently accessed
    oldest_key = @store.min_by { |_, entry| entry.accessed_at }&.first
    delete(oldest_key) if oldest_key
  end

  def load
    return unless File.exist?(@file_path)

    data = File.open(@file_path, "rb") do |f|
      Marshal.load(f)
    end

    @store = data[:store] || {}
    @stats = data[:stats] || @stats
  rescue => e
    puts "Warning: failed to load cache: #{e.message}"
    @store = {}
  end

  def save
    data = { store: @store, stats: @stats }
    File.open(@file_path, "wb") do |f|
      Marshal.dump(data, f)
    end
  end
end

# Test cache
cache = PersistentCache.new("cache.marshal", 5)

# Set values
cache.set("user:1", { name: "John", age: 30 }, 3600)  # 1 hour TTL
cache.set("user:2", { name: "Mary", age: 25 }, 1800)  # 30 min TTL
cache.set("user:3", { name: "Bob", age: 35 })          # no TTL

# Get values
puts "Get user:1: #{cache.get("user:1").inspect}"
puts "Get user:2: #{cache.get("user:2").inspect}"
puts "Get user:3: #{cache.get("user:3").inspect}"
puts "Get user:4 (missing): #{cache.get("user:4").inspect}"

puts "\nStats: #{cache.stats.inspect}"

# Test eviction
cache.set("user:4", { name: "Alice", age: 28 })
cache.set("user:5", { name: "Charlie", age: 32 })
cache.set("user:6", { name: "David", age: 40 })

puts "\nAfter eviction: size=#{cache.size}"
puts "Stats: #{cache.stats.inspect}"

# Test persistence
cache2 = PersistentCache.new("cache.marshal", 5)
puts "\nLoaded from file:"
puts "  user:3: #{cache2.get("user:3").inspect}"
puts "  user:6: #{cache2.get("user:6").inspect}"

# Cleanup
File.delete("cache.marshal") if File.exist?("cache.marshal")

puts "\nPROJECT-COMPLETE"
