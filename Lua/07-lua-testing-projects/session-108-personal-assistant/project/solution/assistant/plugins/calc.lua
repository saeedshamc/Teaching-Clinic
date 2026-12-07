-- assistant/plugins/calc.lua — Calculator plugin
local Calc = {}

-- simple expression evaluator
local function evaluate(expr)
  -- tokenize (Lua patterns don't support | alternation)
  local tokens = {}
  local i = 1
  while i <= #expr do
    local c = expr:sub(i, i)
    if c:match("[%d%.]") then
      local num = expr:match("^[%d%.]+", i)
      table.insert(tokens, num)
      i = i + #num
    elseif c:match("[+%-%*/%^%(%)%-]") then
      table.insert(tokens, c)
      i = i + 1
    else
      i = i + 1
    end
  end
  
  -- recursive descent parser
  local pos = 1
  local function peek() return tokens[pos] end
  local function next() local t = tokens[pos] pos = pos + 1 return t end
  
  local parseExpr  -- forward decl
  
  local function parsePrimary()
    local t = next()
    if t == "(" then
      local v = parseExpr()
      if peek() == ")" then next() end
      return v
    end
    return tonumber(t)
  end
  
  local function parsePower()
    local base = parsePrimary()
    if peek() == "^" then
      next()
      return base ^ parsePower()  -- right-assoc
    end
    return base
  end
  
  local function parseTerm()
    local left = parsePower()
    while peek() == "*" or peek() == "/" do
      local op = next()
      local right = parsePower()
      if op == "*" then left = left * right
      else left = right ~= 0 and left / right or nil end
      if not left then return nil end
    end
    return left
  end
  
  parseExpr = function()
    local left = parseTerm()
    if not left then return nil end
    while peek() == "+" or peek() == "-" do
      local op = next()
      local right = parseTerm()
      if not right then return nil end
      if op == "+" then left = left + right else left = left - right end
    end
    return left
  end
  
  return parseExpr()
end

function Calc.help(assistant, action, args)
  return "Calculator: calc <expression>\nExamples: calc 2+3, calc (4+5)*2"
end

function Calc.eval(assistant, action, args)
  local expr = args.expr or table.concat(args, " ")
  local result = evaluate(expr)
  if result then
    return "Result: " .. result
  else
    return "Invalid expression"
  end
end

return {name="calc", commands=Calc}
