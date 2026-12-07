-- جلسه ۱۴ — for جنریک و Iteratorها

print("=== pairs ===")
local t = {10, 20, 30, name = "Saeed", age = 25}
for k, v in pairs(t) do
  print(k, v)
end

print("\n=== ipairs ===")
for i, v in ipairs(t) do
  print(i, v)
end

print("\n=== pairs with only array ===")
local arr = {"a", "b", "c"}
for k, v in pairs(arr) do
  print(k, v)
end

print("\n=== ipairs with holes ===")
local sparse = {1, nil, 3, nil, 5}
for i, v in ipairs(sparse) do
  print(i, v)
end
-- ipairs در nil متوقف می‌شود

print("\n=== custom iterator ===")
local function countdown(n)
  return function()
    if n > 0 then
      n = n - 1
      return n
    end
  end
end

for i in countdown(5) do
  print(i)
end

print("\n=== iterator with state ===")
local function values(t)
  local i = 0
  return function()
    i = i + 1
    if t[i] ~= nil then
      return i, t[i]
    end
  end
end

local words = {"hello", "world", "lua"}
for i, w in values(words) do
  print(i, w)
end

print("\n=== generic for with multiple returns ===")
local i = 0
for a, b in function()
  i = i + 1
  if i <= 3 then return i, "value" .. i end
end do
  print(a, b)
end

print("\n=== pairs vs ipairs on dict ===")
local dict = {x = 1, y = 2, z = 3}
print("pairs:")
for k, v in pairs(dict) do print(" ", k, v) end
print("ipairs:")
for i, v in ipairs(dict) do print(" ", i, v) end
