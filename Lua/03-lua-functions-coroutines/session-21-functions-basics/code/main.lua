-- جلسه ۲۱ — توابع: مبانی

print("=== Basic function ===")
local function greet(name)
  return "Hello, " .. name
end
print(greet("Saeed"))

print("\n=== Multiple params ===")
local function add(a, b, c)
  return a + b + c
end
print(add(1, 2, 3))

print("\n=== Multiple returns ===")
local function divmod(a, b)
  return math.floor(a / b), a % b
end
local q, r = divmod(17, 5)
print("quotient:", q, "remainder:", r)

print("\n=== No return ===")
local function log(msg)
  print("LOG:", msg)
end
local result = log("test")
print("result:", result)  -- nil

print("\n=== Function as value ===")
local f = function(x)
  return x * 2
end
print(f(5))

local g = f
print(g(10))

print("\n=== Anonymous function ===")
local list = {3, 1, 2}
table.sort(list, function(a, b) return a > b end)
print(table.concat(list, ", "))

print("\n=== Function in table ===")
local math_ops = {
  add = function(a, b) return a + b end,
  sub = function(a, b) return a - b end,
  mul = function(a, b) return a * b end,
}
print(math_ops.add(3, 4))
print(math_ops.sub(10, 5))
print(math_ops.mul(2, 6))
