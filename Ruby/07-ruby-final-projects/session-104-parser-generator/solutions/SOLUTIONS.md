# پاسخ تمرین‌های جلسه ۱۰۴

## آسان

### ۱
```ruby
def parse_and
  left = parse_equality
  while current.value == "&&"
    advance
    right = parse_equality
    left = ASTNode.new(:binary, "&&", [left, right])
  end
  left
end
```

### ۲
```ruby
when :string
  ASTNode.new(:string, advance.value)
```

## متوسط

### ۳
```ruby
def parse_let
  expect(:keyword) # let
  name = expect(:identifier).value
  expect(:operator) # =
  value = parse_expression
  ASTNode.new(:let, name, [value])
end
```

### ۴
```ruby
def parse_call
  name = expect(:identifier).value
  expect(:operator) # (
  args = []
  until current.value == ")"
    args << parse_expression
    advance if current.value == ","
  end
  expect(:operator) # )
  ASTNode.new(:call, name, args)
end
```

## سخت

### ۵
```ruby
def parse_if
  expect(:keyword) # if
  condition = parse_expression
  expect(:operator) # (
  then_branch = parse_expression
  expect(:keyword) # else
  else_branch = parse_expression
  ASTNode.new(:if, nil, [condition, then_branch, else_branch])
end
```

### ۶
```ruby
class ParseError < StandardError
  attr_reader :line, :column
  def initialize(msg, line, column)
    @line = line
    @column = column
    super("#{msg} at line #{line}, column #{column}")
  end
end
```
