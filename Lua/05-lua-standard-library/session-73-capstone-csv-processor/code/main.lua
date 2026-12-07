-- جلسه ۷۳ — Capstone: CSV Processor
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local CSV = require("csv_processor")

print("=== ساخت CSV ===")
local csvContent = [[name,age,city,salary
Ali,30,Tehran,5000
Sara,25,"Isfahan, Iran",4500
Reza,35,"Tehran","6,000"
Maryam,28,Shiraz,5500
Hassan,40,"Mashhad",7000]]

local f = io.open("data.csv", "w")
f:write(csvContent)
f:close()
print("created data.csv")

print("\n=== parse ===")
local processor = CSV.new()
local data = processor:readFile("data.csv")
for i, row in ipairs(data) do
  print(string.format("row %d: %s, %s, %s, %s",
    i, row.name, row.age, row.city, row.salary))
end

print("\n=== statistics ===")
processor:stats(data, "age")
processor:stats(data, "salary")

print("\n=== filter ===")
local filtered = processor:filter(data, function(row)
  return tonumber(row.age) > 30
end)
print("age > 30:", #filtered, "rows")

print("\n=== sort ===")
processor:sort(data, "age")
print("sorted by age (first 3):")
for i = 1, math.min(3, #data) do
  print("  " .. data[i].name .. " (" .. data[i].age .. ")")
end

print("\n=== export to JSON ===")
local json = processor:toJSON(data)
print(json:sub(1, 200) .. "...")

os.remove("data.csv")
print("\nSESSION73-OK")
