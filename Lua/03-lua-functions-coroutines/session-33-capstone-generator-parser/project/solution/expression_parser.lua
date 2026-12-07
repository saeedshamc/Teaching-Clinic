-- پروژهٔ جلسه ۳۳ — Expression Parser
local function tokenize(input)
  return coroutine.wrap(function()
    local i, n = 1, #input
    while i <= n do
      local ch = input:sub(i, i)
      if ch:match("%s") then
        i = i + 1
      elseif ch:match("%d") or ch == "." then
        local j = i
        while j <= n and input:sub(j, j):match("[%d%.]") do j = j + 1 end
        coroutine.yield(input:sub(i, j - 1))
        i = j
      else
        coroutine.yield(ch)
        i = i + 1
      end
    end
  end)
end

local function parse(tokenIter)
  local tokens = {}
  for t in tokenIter do table.insert(tokens, t) end
  local pos = 0
  local parseExpr, parseTerm, parseFactor
  local function peek() return tokens[pos + 1] end
  local function next() pos = pos + 1 return tokens[pos] end
  
  function parseExpr()
    local left = parseTerm()
    while peek() == "+" or peek() == "-" do
      local op = next()
      local right = parseTerm()
      left = {type = "binary", op = op, left = left, right = right}
    end
    return left
  end
  
  function parseTerm()
    local left = parseFactor()
    while peek() == "*" or peek() == "/" do
      local op = next()
      local right = parseFactor()
      left = {type = "binary", op = op, left = left, right = right}
    end
    return left
  end
  
  function parseFactor()
    local token = next()
    if token == "(" then
      local expr = parseExpr()
      next()  -- consume )
      return expr
    elseif token:match("%d") then
      return {type = "number", value = tonumber(token)}
    end
  end
  
  return parseExpr()
end

local function evaluate(node)
  if node.type == "number" then return node.value end
  if node.type == "binary" then
    local l = evaluate(node.left)
    local r = evaluate(node.right)
    if node.op == "+" then return l + r
    elseif node.op == "-" then return l - r
    elseif node.op == "*" then return l * r
    elseif node.op == "/" then return l / r end
  end
end

local tokens = tokenize("2 + 3 * (4 - 1)")
local ast = parse(tokens)
print("result:", evaluate(ast))  -- 11
