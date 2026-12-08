# پاسخ پروژه جلسه ۱۰۴ — Parser Generator
puts "=== Parser Generator Project ==="

# ─── Tokenizer ───
Token = Struct.new(:type, :value, :line)

class Tokenizer
  KEYWORDS = %w[let var fn if else while return true false].freeze

  def initialize(code)
    @code = code
    @pos = 0
    @line = 1
  end

  def tokenize
    tokens = []
    until eof?
      if match?(/\s/)
        advance_ws
      elsif match?(/\d+(\.\d+)?/)
        tokens << Token.new(:number, scan_number, @line)
      elsif match?(/[a-zA-Z_][a-zA-Z0-9_]*/)
        word = scan_identifier
        type = KEYWORDS.include?(word) ? :keyword : :identifier
        tokens << Token.new(type, word, @line)
      elsif match?(/[+\-*()=<>!&|\/]/)
        tokens << Token.new(:operator, scan_operator, @line)
      else
        raise "Unexpected character '#{@code[@pos]}' at line #{@line}"
      end
    end
    tokens << Token.new(:eof, nil, @line)
    tokens
  end

  private

  def eof?
    @pos >= @code.length
  end

  def match?(pattern)
    @code[@pos..]&.match?(/\A#{pattern}/)
  end

  def advance_ws
    while @pos < @code.length && @code[@pos] =~ /\s/
      @line += 1 if @code[@pos] == "\n"
      @pos += 1
    end
  end

  def scan_number
    match = @code[@pos..].match(/\A\d+(\.\d+)?/)
    num = match[0]
    @pos += num.length
    num.include?(".") ? num.to_f : num.to_i
  end

  def scan_identifier
    match = @code[@pos..].match(/\A[a-zA-Z_][a-zA-Z0-9_]*/)
    word = match[0]
    @pos += word.length
    word
  end

  def scan_operator
    two = @code[@pos, 2]
    if %w[== != <= >= && ||].include?(two)
      @pos += 2
      return two
    end
    op = @code[@pos]
    @pos += 1
    op
  end
end

# ─── AST ───
class ASTNode
  attr_reader :type, :value, :children

  def initialize(type, value = nil, children = [])
    @type = type
    @value = value
    @children = children
  end

  def to_s(indent = 0)
    pad = "  " * indent
    if @children.empty?
      "#{pad}#{@type}(#{@value})"
    else
      "#{pad}#{@type}(#{@value})\n" + @children.map { |c| c.to_s(indent + 1) }.join("\n")
    end
  end
end

# ─── Parser ───
class Parser
  def initialize(tokens)
    @tokens = tokens
    @pos = 0
  end

  def parse
    expr = parse_expression
    expect(:eof, "Unexpected token after expression")
    expr
  end

  private

  def current
    @tokens[@pos]
  end

  def advance
    token = current
    @pos += 1
    token
  end

  def expect(type, message = nil)
    if current.type == type
      advance
    else
      raise "#{message || "Expected #{type}, got #{current.type}"} at line #{current.line}"
    end
  end

  def parse_expression
    parse_or
  end

  def parse_or
    left = parse_and
    while current.type == :operator && current.value == "||"
      advance
      right = parse_and
      left = ASTNode.new(:binary, "||", [left, right])
    end
    left
  end

  def parse_and
    left = parse_equality
    while current.type == :operator && current.value == "&&"
      advance
      right = parse_equality
      left = ASTNode.new(:binary, "&&", [left, right])
    end
    left
  end

  def parse_equality
    left = parse_comparison
    while current.type == :operator && %w[== !=].include?(current.value)
      op = advance.value
      right = parse_comparison
      left = ASTNode.new(:binary, op, [left, right])
    end
    left
  end

  def parse_comparison
    left = parse_term
    while current.type == :operator && %w[< > <= >=].include?(current.value)
      op = advance.value
      right = parse_term
      left = ASTNode.new(:binary, op, [left, right])
    end
    left
  end

  def parse_term
    left = parse_factor
    while current.type == :operator && %w[+ -].include?(current.value)
      op = advance.value
      right = parse_factor
      left = ASTNode.new(:binary, op, [left, right])
    end
    left
  end

  def parse_factor
    left = parse_unary
    while current.type == :operator && %w[* /].include?(current.value)
      op = advance.value
      right = parse_unary
      left = ASTNode.new(:binary, op, [left, right])
    end
    left
  end

  def parse_unary
    if current.type == :operator && %w[- !].include?(current.value)
      op = advance.value
      operand = parse_unary
      ASTNode.new(:unary, op, [operand])
    else
      parse_primary
    end
  end

  def parse_primary
    case current.type
    when :number
      ASTNode.new(:number, advance.value)
    when :identifier
      ASTNode.new(:identifier, advance.value)
    when :keyword
      if current.value == "true"
        advance
        ASTNode.new(:boolean, true)
      elsif current.value == "false"
        advance
        ASTNode.new(:boolean, false)
      else
        raise "Unexpected keyword: #{current.value} at line #{current.line}"
      end
    when :operator
      if current.value == "("
        advance
        expr = parse_expression
        unless current.type == :operator && current.value == ")"
          raise "Expected ) at line #{current.line}"
        end
        advance
        expr
      else
        raise "Unexpected operator: #{current.value} at line #{current.line}"
      end
    else
      raise "Unexpected token: #{current.type} at line #{current.line}"
    end
  end
end

# ─── Evaluator ───
class Evaluator
  def initialize(env = {})
    @env = env
  end

  def eval(node)
    case node.type
    when :number then node.value
    when :boolean then node.value
    when :identifier then @env[node.value] || raise("Undefined variable: #{node.value}")
    when :binary then eval_binary(node)
    when :unary then eval_unary(node)
    else raise "Unknown node: #{node.type}"
    end
  end

  private

  def eval_binary(node)
    left = eval(node.children[0])
    right = eval(node.children[1])

    case node.value
    when "+" then left + right
    when "-" then left - right
    when "*" then left * right
    when "/" then left / right
    when "==" then left == right
    when "!=" then left != right
    when "<" then left < right
    when ">" then left > right
    when "<=" then left <= right
    when ">=" then left >= right
    when "&&" then left && right
    when "||" then left || right
    else raise "Unknown operator: #{node.value}"
    end
  end

  def eval_unary(node)
    value = eval(node.children[0])
    case node.value
    when "-" then -value
    when "!" then !value
    else raise "Unknown unary: #{node.value}"
    end
  end
end

# ─── Expression Parser (convenience) ───
class ExpressionParser
  def self.parse_and_eval(expr, env = {})
    tokens = Tokenizer.new(expr).tokenize
    ast = Parser.new(tokens).parse
    Evaluator.new(env).eval(ast)
  end

  def self.parse(expr)
    tokens = Tokenizer.new(expr).tokenize
    Parser.new(tokens).parse
  end
end

# ─── Demo ───
puts "--- Tokenizing ---"
code = "x + 2 * (3 - 1)"
tokens = Tokenizer.new(code).tokenize
tokens.each { |t| puts "  #{t.type}: #{t.value.inspect}" }

puts "\n--- Parsing ---"
ast = Parser.new(tokens).parse
puts ast.to_s

puts "\n--- Evaluating ---"
env = { "x" => 10 }
puts "#{code} = #{ExpressionParser.parse_and_eval(code, env)}"

puts "\n--- Test expressions ---"
tests = [
  ["2 + 3 * 4", {}],
  ["(2 + 3) * 4", {}],
  ["10 / 2", {}],
  ["x > 5", { "x" => 10 }],
  ["x > 5 && x < 20", { "x" => 10 }],
  ["!true", {}],
  ["-5 + 3", {}],
  ["1 + 2 == 3", {}],
  ["true || false", {}],
  ["false && true", {}]
]

tests.each do |expr, env|
  begin
    result = ExpressionParser.parse_and_eval(expr, env)
    puts "#{expr} = #{result}"
  rescue => e
    puts "#{expr} → Error: #{e.message}"
  end
end

puts "\nPROJECT-COMPLETE"
