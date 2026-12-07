-- جلسه ۱۸ — Table Library

print("=== insert/remove ===")
local t = {1, 2, 3}
table.insert(t, 4)
print("after insert:", table.concat(t, ", "))
table.insert(t, 1, 0)
print("after insert at 1:", table.concat(t, ", "))
table.insert(t, 5, 99)
print("after insert at 5:", table.concat(t, ", "))
table.remove(t)
print("after remove last:", table.concat(t, ", "))
table.remove(t, 1)
print("after remove first:", table.concat(t, ", "))

print("\n=== concat ===")
local words = {"hello", "world", "lua"}
print(table.concat(words))
print(table.concat(words, ", "))
print(table.concat(words, "-", 1, 2))

print("\n=== sort ===")
local nums = {5, 3, 8, 1, 9, 2}
table.sort(nums)
print("sorted:", table.concat(nums, ", "))
table.sort(nums, function(a, b) return a > b end)
print("descending:", table.concat(nums, ", "))

local fruits = {"banana", "apple", "cherry", "date"}
table.sort(fruits)
print("fruits:", table.concat(fruits, ", "))

print("\n=== unpack/pack ===")
local t2 = {10, 20, 30}
print(table.unpack(t2))
print(table.unpack(t2, 2))  -- 20 30

local function sum(...)
  local args = table.pack(...)
  local total = 0
  for i = 1, args.n do total = total + args[i] end
  return total
end
print("sum:", sum(1, 2, 3, 4, 5))

print("\n=== move ===")
local src = {1, 2, 3, 4, 5}
local dst = {}
table.move(src, 1, 5, 1, dst)
print("dst:", table.concat(dst, ", "))

local dst2 = {"a", "b", "c"}
table.move(src, 2, 4, 2, dst2)
print("dst2:", table.concat(dst2, ", "))
