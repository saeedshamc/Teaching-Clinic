-- پروژهٔ جلسه ۶ — Calculator
print("=== Calculator ===")
print("Enter first number:")
local a = tonumber(io.read())
print("Enter operator (+, -, *, /, //, %, ^, &, |, ~):")
local op = io.read()
print("Enter second number:")
local b = tonumber(io.read())

if not a or not b then
  print("Error: invalid numbers")
  return
end

local result
if op == "+" then result = a + b
elseif op == "-" then result = a - b
elseif op == "*" then result = a * b
elseif op == "/" then result = a / b
elseif op == "//" then result = a // b
elseif op == "%" then result = a % b
elseif op == "^" then result = a ^ b
elseif op == "&" then result = a & b
elseif op == "|" then result = a | b
elseif op == "~" then result = a ~ b
else print("Unknown operator") return
end

if result ~= result then
  print("Error: NaN result")
elseif result == math.huge or result == -math.huge then
  print("Error: division by zero")
else
  print(string.format("%s %s %s = %s", a, op, b, result))
end
