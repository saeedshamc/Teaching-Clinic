-- پروژهٔ جلسه ۶۶ — تست sort library
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local SortLib = require("sort_lib")

local users = {
  {name="Sara", age=25, score=88},
  {name="Ali", age=30, score=95},
  {name="Reza", age=20, score=92},
  {name="Maryam", age=28, score=95},
}

print("=== sortBy age ===")
for _, u in ipairs(SortLib.sortBy(users, "age")) do
  print(" ", u.name, u.age)
end

print("\n=== sortBy score desc ===")
for _, u in ipairs(SortLib.sortBy(users, "score", true)) do
  print(" ", u.name, u.score)
end

print("\n=== sortByMultiple ===")
for _, u in ipairs(SortLib.sortByMultiple(users, {"-score", "age"})) do
  print(" ", u.name, u.score, u.age)
end

print("\n=== topN ===")
local scores = {95, 82, 91, 78, 88, 99, 85, 92}
local top3 = SortLib.topN(scores, 3, function(a, b) return a > b end)
print("top 3:", table.concat(top3, ", "))
print("DONE")
