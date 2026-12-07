# پروژهٔ جلسه ۴۹ — Custom Data Structures Solution
puts "=== Custom Data Structures ==="

# Tree with Enumerable
class TreeNode
  include Enumerable

  attr_reader :value, :children

  def initialize(value, children = [])
    @value = value
    @children = children
  end

  def each(&block)
    yield @value
    @children.each { |child| child.each(&block) }
  end

  def add_child(node)
    @children << node
    self
  end
end

# Graph with Enumerable
class Graph
  include Enumerable

  def initialize
    @nodes = {}
    @edges = Hash.new { |h, k| h[k] = [] }
  end

  def add_node(node)
    @nodes[node] = true
    self
  end

  def add_edge(from, to)
    @edges[from] << to
    self
  end

  def each(&block)
    @nodes.keys.each(&block)
  end

  def neighbors(node)
    @edges[node]
  end
end

# Infinite sequence
class FibonacciSequence
  include Enumerable

  def initialize
    @a = 0
    @b = 1
  end

  def each
    loop do
      yield @a
      @a, @b = @b, @a + @b
    end
  end
end

# Result set
class ResultSet
  include Enumerable

  def initialize(rows = [])
    @rows = rows
  end

  def each(&block)
    @rows.each(&block)
  end

  def <<(row)
    @rows << row
    self
  end

  def where(&block)
    ResultSet.new(@rows.select(&block))
  end

  def order_by(field, direction = :asc)
    sorted = @rows.sort_by { |r| r[field] }
    sorted.reverse! if direction == :desc
    ResultSet.new(sorted)
  end

  def limit(n)
    ResultSet.new(@rows.first(n))
  end
end

# Test tree
puts "Tree traversal:"
tree = TreeNode.new(1)
tree.add_child(TreeNode.new(2).add_child(TreeNode.new(4)).add_child(TreeNode.new(5)))
tree.add_child(TreeNode.new(3).add_child(TreeNode.new(6)))

puts "  All values: #{tree.to_a.inspect}"
puts "  Sum: #{tree.sum}"
puts "  Count: #{tree.count}"
puts "  Even values: #{tree.select(&:even?).inspect}"

# Test graph
puts "\nGraph:"
graph = Graph.new
graph.add_node("A").add_node("B").add_node("C").add_node("D")
graph.add_edge("A", "B").add_edge("B", "C").add_edge("C", "D")

puts "  Nodes: #{graph.to_a.inspect}"
puts "  A neighbors: #{graph.neighbors("A").inspect}"
puts "  B neighbors: #{graph.neighbors("B").inspect}"

# Test fibonacci
puts "\nFibonacci sequence:"
fib = FibonacciSequence.new
puts "  First 10: #{fib.lazy.take(10).to_a.inspect}"
puts "  Even first 5: #{fib.lazy.select(&:even?).take(5).to_a.inspect}"

# Test result set
puts "\nResult set:"
results = ResultSet.new
results << {name: "Alice", age: 30, salary: 100000}
results << {name: "Bob", age: 25, salary: 120000}
results << {name: "Charlie", age: 35, salary: 90000}
results << {name: "Diana", age: 28, salary: 110000}

puts "  All names: #{results.map { |r| r[:name] }.inspect}"
puts "  Age > 28: #{results.where { |r| r[:age] > 28 }.map { |r| r[:name] }.inspect}"
puts "  Order by salary desc: #{results.order_by(:salary, :desc).map { |r| r[:name] }.inspect}"
puts "  Limit 2: #{results.limit(2).map { |r| r[:name] }.inspect}"

puts "\nPROJECT-COMPLETE"
