-- پروژهٔ جلسه ۱۴ — Iterator Collection
print("=== pairs vs ipairs ===")
local t = {10, 20, 30, name = "Saeed", age = 25}
print("pairs:")
for k, v in pairs(t) do print(" ", k, v) end
print("ipairs:")
for i, v in ipairs(t) do print(" ", i, v) end

print("\n=== Custom iterators ===")
local function range(start, stop, step)
  step = step or 1
  local i = start
  return function()
    if (step > 0 and i <= stop) or (step < 0 and i >= stop) then
      local val = i
      i = i + step
      return val
    end
  end
end

print("range(1, 5):")
for i in range(1, 5) do io.write(i .. " ") end
print()
print("range(10, 1, -2):")
for i in range(10, 1, -2) do io.write(i .. " ") end
print()

print("\n=== Fibonacci ===")
local function fib()
  local a, b = 0, 1
  return function()
    a, b = b, a + b
    return a
  end
end
for i in fib() do
  if i > 100 then break end
  io.write(i .. " ")
end
print()

print("\n=== Nested traverse ===")
local data = {
  user = {name = "Saeed", age = 25},
  settings = {theme = "dark", lang = "fa"},
  tags = {"lua", "programming"},
}
for k, v in pairs(data) do
  if type(v) == "table" then
    print(k .. ":")
    for k2, v2 in pairs(v) do
      print("  " .. k2 .. ": " .. tostring(v2))
    end
  end
end
