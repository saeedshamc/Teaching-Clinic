-- پروژهٔ جلسه ۷۳ — تست pipeline
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Pipeline = require("pipeline")
local CSV = require("csv_processor")

-- ساخت CSV
local f = io.open("input.csv", "w")
f:write("name,age,salary\nAli,30,5000\nSara,25,4500\nReza,35,6000\n")
f:close()

local pipeline = Pipeline.new()
local csv = CSV.new()

pipeline:addStage("read_csv", function(path)
  return csv:readFile(path)
end)

pipeline:addStage("validate", function(data)
  local valid = {}
  for _, row in ipairs(data) do
    if tonumber(row.age) and tonumber(row.salary) then
      table.insert(valid, row)
    end
  end
  return valid
end)

pipeline:addStage("filter_adults", function(data)
  return csv:filter(data, function(row)
    return tonumber(row.age) >= 30
  end)
end)

pipeline:addStage("sort_by_salary", function(data)
  csv:sort(data, "salary", false)
  return data
end)

pipeline:addStage("add_bonus", function(data)
  for _, row in ipairs(data) do
    row.bonus = math.floor(tonumber(row.salary) * 0.1)
  end
  return data
end)

local result = pipeline:run("input.csv")
pipeline:report()

if result then
  print("\nProcessed data:")
  for _, row in ipairs(result) do
    print(string.format("  %s: age=%s, salary=%s, bonus=%s",
      row.name, row.age, row.salary, row.bonus))
  end
  print("\nJSON output:")
  print(csv:toJSON(result))
end

os.remove("input.csv")
print("DONE")
