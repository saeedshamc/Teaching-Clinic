-- پروژهٔ جلسه ۲۵ — Varargs Playground
local function sum(...)
  local t = {...}
  local s = 0
  for _, v in ipairs(t) do s = s + v end
  return s
end

local function count(...) return select('#', ...) end

local function logger(...)
  local t = table.pack(...)
  print("LOG:", t.n, "args")
  for i = 1, t.n do
    print(" ", i, type(t[i]), t[i])
  end
end

local function wrapper(...)
  logger(...)
end

print("sum:", sum(1, 2, 3, 4))
print("count:", count(1, "a", true))
wrapper(1, "two", 3.14, nil)
