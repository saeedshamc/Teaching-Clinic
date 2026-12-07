# پروژهٔ جلسه ۶ — Symbol Manager Solution
puts "=== Symbol Manager ==="

# Symbol manager class
class SymbolManager
  def initialize
    @symbols = {}
    @count = 0
  end

  def register(name)
    sym = name.to_sym
    unless @symbols.key?(sym)
      @symbols[sym] = { created: Time.now, uses: 0 }
      @count += 1
    end
    @symbols[sym][:uses] += 1
    sym
  end

  def stats
    puts "Total symbols: #{@count}"
    puts "Most used:"
    @symbols.sort_by { |_, v| -v[:uses] }.first(5).each do |sym, data|
      puts "  #{sym}: #{data[:uses]} uses"
    end
  end

  def all_symbols
    @symbols.keys
  end
end

manager = SymbolManager.new

# Register symbols
%i[name email age city status].each do |sym|
  manager.register(sym.to_s)
end

# Use symbols
puts "Registered: #{manager.all_symbols.inspect}"
manager.register("name")  # reuse
manager.register("name")  # reuse

manager.stats

# Keyword arguments demo
def create_user(name:, email:, age: nil, **options)
  user = { name: name, email: email, age: age }
  user.merge!(options)
  user
end

user = create_user(
  name: "Alice",
  email: "alice@example.com",
  age: 30,
  city: "Tehran",
  active: true
)
puts "\nUser: #{user.inspect}"

# Symbol arrays
colors = %i[red green blue yellow]
puts "Colors: #{colors.inspect}"

# Symbol to_proc
names = ["alice", "bob", "charlie"]
puts "Symbolized: #{names.map(&:to_sym).inspect}"
puts "Upcased: #{names.map(&:upcase).inspect}"

puts "\nPROJECT-COMPLETE"
