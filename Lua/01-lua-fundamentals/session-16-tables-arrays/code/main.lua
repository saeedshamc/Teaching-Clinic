-- جلسه ۱۶ — Table به‌عنوان آرایه

print("=== Basic table ===")
local t = {}
local arr = {10, 20, 30}
print("arr[1]:", arr[1])  -- 10
print("arr[2]:", arr[2])  -- 20
print("#arr:", #arr)      -- 3

print("\n=== insert/remove ===")
local t2 = {1, 2, 3}
table.insert(t2, 4)
print("after insert:", table.concat(t2, ", "))
table.insert(t2, 1, 0)
print("after insert at 1:", table.concat(t2, ", "))
table.remove(t2)
print("after remove last:", table.concat(t2, ", "))
table.remove(t2, 1)
print("after remove first:", table.concat(t2, ", "))

print("\n=== ipairs ===")
local words = {"hello", "world", "lua"}
for i, w in ipairs(words) do
  print(i, w)
end

print("\n=== Array operations ===")
local nums = {5, 3, 8, 1, 9}
local sum = 0
for _, n in ipairs(nums) do sum = sum + n end
print("sum:", sum)
local max = nums[1]
for _, n in ipairs(nums) do if n > max then max = n end end
print("max:", max)

print("\n=== Table constructor ===")
local explicit = {[1] = "a", [2] = "b", [3] = "c"}
print(explicit[1], explicit[2], explicit[3])

print("\n=== Holes ===")
local sparse = {1, nil, 3}
print("#sparse:", #sparse)  -- undefined!
for i = 1, 5 do print(i, sparse[i]) end

print("\n=== Array of tables ===")
local users = {
  {name = "Saeed", age = 25},
  {name = "Ali", age = 30},
}
for i, u in ipairs(users) do
  print(i, u.name, u.age)
end
