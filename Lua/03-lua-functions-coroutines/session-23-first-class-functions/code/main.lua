-- جلسه ۲۳ — First-Class Functions

print("=== Function as value ===")
local double = function(x) return x * 2 end
local triple = function(x) return x * 3 end
print(double(5), triple(5))

print("\n=== Function as argument ===")
local function apply(f, x)
  return f(x)
end
print(apply(double, 10))
print(apply(triple, 10))

print("\n=== Function returning function ===")
local function makeMultiplier(n)
  return function(x)
    return x * n
  end
end
local times2 = makeMultiplier(2)
local times5 = makeMultiplier(5)
print(times2(3), times5(3))

print("\n=== Higher-order: map ===")
local function map(t, f)
  local result = {}
  for i, v in ipairs(t) do
    result[i] = f(v)
  end
  return result
end

local nums = {1, 2, 3, 4, 5}
local doubled = map(nums, function(x) return x * 2 end)
print(table.concat(doubled, ", "))

print("\n=== Higher-order: filter ===")
local function filter(t, f)
  local result = {}
  for _, v in ipairs(t) do
    if f(v) then table.insert(result, v) end
  end
  return result
end
local evens = filter(nums, function(x) return x % 2 == 0 end)
print(table.concat(evens, ", "))

print("\n=== Higher-order: reduce ===")
local function reduce(t, f, init)
  local acc = init
  for _, v in ipairs(t) do
    acc = f(acc, v)
  end
  return acc
end
local sum = reduce(nums, function(a, b) return a + b end, 0)
print("sum:", sum)

print("\n=== Function composition ===")
local function compose(f, g)
  return function(x) return f(g(x)) end
end
local add10 = function(x) return x + 10 end
local square = function(x) return x * x end
local composed = compose(square, add10)
print("composed:", composed(5))  -- square(add10(5)) = 225
