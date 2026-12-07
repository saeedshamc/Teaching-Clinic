-- پروژهٔ جلسه ۲۱ — Function Library
local lib = {}

lib.add = function(a, b) return a + b end
lib.sub = function(a, b) return a - b end
lib.mul = function(a, b) return a * b end
lib.div = function(a, b) return a / b end

lib.compose = function(f, g)
  return function(x) return f(g(x)) end
end

lib.pipe = function(x, ...)
  local funcs = {...}
  for _, f in ipairs(funcs) do
    x = f(x)
  end
  return x
end

-- تست
print("add:", lib.add(3, 4))
print("mul:", lib.mul(2, 5))

local double = function(x) return x * 2 end
local add10 = function(x) return x + 10 end
local composed = lib.compose(double, add10)
print("composed:", composed(5))  -- double(add10(5)) = 30

local piped = lib.pipe(5, add10, double)
print("piped:", piped)  -- double(add10(5)) = 30
