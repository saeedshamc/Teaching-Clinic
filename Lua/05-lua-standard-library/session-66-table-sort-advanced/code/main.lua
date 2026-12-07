-- جلسه ۶۶ — table.sort advanced

print("=== basic sort ===")
local nums = {5, 2, 8, 1, 9, 3}
table.sort(nums)
print(table.concat(nums, ", "))

table.sort(nums, function(a, b) return a > b end)
print("desc:", table.concat(nums, ", "))

print("\n=== sort objects ===")
local users = {
  {name="Sara", age=25, score=88},
  {name="Ali", age=30, score=95},
  {name="Reza", age=20, score=92},
  {name="Maryam", age=28, score=95},
}

table.sort(users, function(a, b) return a.age < b.age end)
print("by age:")
for _, u in ipairs(users) do print(" ", u.name, u.age) end

table.sort(users, function(a, b) return a.score > b.score end)
print("by score desc:")
for _, u in ipairs(users) do print(" ", u.name, u.score) end

print("\n=== multi-key sort ===")
table.sort(users, function(a, b)
  if a.score ~= b.score then return a.score > b.score end
  return a.age < b.age
end)
print("by score desc, then age:")
for _, u in ipairs(users) do print(" ", u.name, u.score, u.age) end

print("\n=== stable sort با index ===")
local items = {
  {name="a", priority=1},
  {name="b", priority=2},
  {name="c", priority=1},
  {name="d", priority=2},
}
-- add index for stable sort
for i, item in ipairs(items) do item._index = i end
table.sort(items, function(a, b)
  if a.priority ~= b.priority then return a.priority < b.priority end
  return a._index < b._index
end)
print("stable by priority:")
for _, item in ipairs(items) do print(" ", item.name, item.priority) end

print("\n=== sort با __lt metamethod ===")
local Student = {}
Student.__index = Student
function Student.new(name, grade)
  return setmetatable({name=name, grade=grade}, Student)
end
Student.__lt = function(a, b) return a.grade < b.grade end

local students = {
  Student.new("Ali", 90),
  Student.new("Sara", 85),
  Student.new("Reza", 92),
}
table.sort(students)  -- از __lt استفاده می‌کند
print("students by grade:")
for _, s in ipairs(students) do print(" ", s.name, s.grade) end

print("\n=== sort strings ===")
local words = {"banana", "apple", "cherry", "date"}
table.sort(words)
print(table.concat(words, ", "))
table.sort(words, function(a, b) return #a < #b end)
print("by length:", table.concat(words, ", "))

print("\n=== sort dates ===")
local events = {
  {name="meeting", date="2024-06-15"},
  {name="deadline", date="2024-06-10"},
  {name="launch", date="2024-06-20"},
}
table.sort(events, function(a, b) return a.date < b.date end)
for _, e in ipairs(events) do print(" ", e.date, e.name) end

print("\n=== partial sort (top N) ===")
local scores = {95, 82, 91, 78, 88, 99, 85, 92}
-- برای top 3 فقط، کل را sort نمی‌کنیم
table.sort(scores, function(a, b) return a > b end)
print("top 3:", scores[1], scores[2], scores[3])

print("\nSESSION66-OK")
