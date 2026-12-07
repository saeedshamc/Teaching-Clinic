-- جلسه ۲۲ — چند Return Value

print("=== Multiple returns ===")
local function divmod(a, b)
  return math.floor(a / b), a % b
end
local q, r = divmod(17, 5)
print("divmod:", q, r)

print("\n=== First value only ===")
local function f()
  return 1, 2, 3
end
print("all:", f())
local a = f()
print("first only:", a)

print("\n=== Multi-assignment ===")
local x, y, z = 10, 20, 30
print(x, y, z)

local p, q2, r2 = divmod(20, 7)
print(p, q2, r2)

print("\n=== Return in function calls ===")
local function multi()
  return 1, 2, 3
end

local function count(...)
  return select('#', ...)
end
print("count:", count(multi()))  -- 3

local function sum(...)
  local total = 0
  for _, v in ipairs({...}) do total = total + v end
  return total
end
print("sum:", sum(multi()))  -- 6

print("\n=== table.unpack ===")
local t = {10, 20, 30}
print(table.unpack(t))
local function add3(...)
  local a, b, c = ...
  return a + b + c
end
print("add3:", add3(table.unpack(t)))

print("\n=== Swap with multi-assign ===")
local m, n = 5, 10
m, n = n, m
print("swapped:", m, n)

print("\n=== minmax ===")
local function minmax(a, b)
  if a < b then return a, b else return b, a end
end
local min, max = minmax(7, 3)
print("min:", min, "max:", max)
