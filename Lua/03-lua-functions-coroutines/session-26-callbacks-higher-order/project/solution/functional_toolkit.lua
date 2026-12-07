-- پروژهٔ جلسه ۲۶ — Functional Toolkit
local function map(t, f)
  local r = {}
  for i, v in ipairs(t) do r[i] = f(v) end
  return r
end

local function filter(t, f)
  local r = {}
  for _, v in ipairs(t) do
    if f(v) then table.insert(r, v) end
  end
  return r
end

local function reduce(t, f, init)
  local acc = init
  for _, v in ipairs(t) do acc = f(acc, v) end
  return acc
end

local function compose(f, g)
  return function(x) return f(g(x)) end
end

local function pipe(...)
  local funcs = {...}
  return function(x)
    for _, f in ipairs(funcs) do x = f(x) end
    return x
  end
end

local function partial(f, ...)
  local args = {...}
  return function(...)
    local all = {}
    for _, a in ipairs(args) do table.insert(all, a) end
    for _, a in ipairs({...}) do table.insert(all, a) end
    return f(table.unpack(all))
  end
end

-- تست
local nums = {1, 2, 3, 4, 5}
print("map:", table.concat(map(nums, function(x) return x * 2 end), ", "))
print("filter:", table.concat(filter(nums, function(x) return x % 2 == 0 end), ", "))
print("reduce:", reduce(nums, function(a, b) return a + b end, 0))

local add = function(a, b) return a + b end
local add5 = partial(add, 5)
print("partial:", add5(3))  -- 8
