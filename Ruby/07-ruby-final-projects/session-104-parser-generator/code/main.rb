# جلسه ۱۰۴ — کد دمو: Parser Generator
puts "=== Parser Generator ==="

# Token types
Token = Struct.new(:type, :value, :line)

# Tokenizer
class Tokenizer
  TOKEN_TYPES = {
    number: /\d+(\.\d+)?/,
    identifier: /[a-zA-Z_][a-zA-Z0-9_]*/,
    operator: /[+\-*()=<>!&|\/]/,
    whitespace: /\s+/
  }.freeze

  KEYWORDS = %w[let var fn if else while return true false].freeze

  def initialize(code)
    @code = code
    @tokens = []
    @pos = 0
  end

  def tokenize
    until @pos >= @code.length
      if match?(TOKEN_TYPES[:whitespace])
        advance(1)
      elsif match?(TOKEN_TYPES[:number])
        @tokens << Token.new(:number, scan_number, current_line)
      elsif match?(TOKEN_TYPES[:identifier])
        word = scan_identifier
        type = KEYWORDS.include?(word) ? :keyword : :identifier
        @tokens << Token.new(type, word, current_line)
      elsif match?(TOKEN_TYPES[:operator])
        @tokens << Token.new(:operator, scan_operator, current_line)
      else
        raise "Unexpected character: #{@code[@pos]} at line #{current_line}"
      end
    end
    @tokens << Token.new(:eof, nil, current_line)
    @tokens
  end

  private

  def match?(pattern)
    @code[@pos..]&.match?(/\A#{pattern}/)
  end

  def scan_number
    match = @code[@pos..].match(/\A\d+(\.\d+)?/)
    num = match[0]
    advance(num.length)
    num.include?(".") ? num.to_f : num.to_i
  end

  def scan_identifier
    match = @code[@pos..].match(/\A[a-zA-Z_][a-zA-Z0-9_]*/)
    word = match[0]
    advance(word.length)
    word
  end

  def scan_operator
    # Handle multi-char operators
    two_char = @code[@pos, 2]
    if %w[== != <= >= && ||].include?(two_char)
      advance(2)
      return two_char
    end
    op = @code[@pos]
    advance(1)
    op
  end

  def advance(n)
    @pos += n
  end

  def current_line
    @code[0...@pos].count("\n") + 1
  end
end

# AST Node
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

# Parser — Recursive Descent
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
    parse_equality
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

# Evaluator
class Evaluator
  def initialize(env = {})
    @env = env
  end

  def eval(node)
    case node.type
    when :number
      node.value
    when :boolean
      node.value
    when :identifier
      @env[node.value] || raise("Undefined variable: #{node.value}")
    when :binary
      eval_binary(node)
    when :unary
      eval_unary(node)
    else
      raise "Unknown node type: #{node.type}"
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

# Demo
puts "--- Tokenizing ---"
code = "x + 2 * (3 - 1)"
tokens = Tokenizer.new(code).tokenize
tokens.each { |t| puts "  #{t.type}: #{t.value.inspect}" }

puts "\n--- Parsing ---"
ast = Parser.new(tokens).parse
puts ast.to_s

puts "\n--- Evaluating ---"
env = { "x" => 10 }
evaluator = Evaluator.new(env)
result = evaluator.eval(ast)
puts "#{code} = #{result}"

# More examples
examples = [
  "2 + 3 * 4",
  "(2 + 3) * 4",
  "10 / 2",
  "x > 5",
  "!true",
  "-5 + 3"
]

examples.each do |expr|
  begin
    tokens = Tokenizer.new(expr).tokenize
    ast = Parser.new(tokens).parse
    env = { "x" => 10 }
    result = Evaluator.new(env).eval(ast)
    puts "#{expr} = #{result}"
  rescue => e
    puts "#{expr} → Error: #{e.message}"
  end
end

puts "\nPARSER GENERATOR OK"
