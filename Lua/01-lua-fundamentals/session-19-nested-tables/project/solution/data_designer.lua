-- پروژهٔ جلسه ۱۹ — Data Structure Designer
local function designer()
  -- array of tables
  local students = {
    {name = "Saeed", grades = {90, 85, 92}},
    {name = "Ali", grades = {80, 88, 91}},
  }
  
  -- matrix
  local matrix = {{1,2,3},{4,5,6},{7,8,9}}
  
  -- nested dict
  local school = {
    name = "MySchool",
    students = students,
    matrix = matrix,
    config = {debug = true, year = 2024}
  }
  
  -- traverse
  local function traverse(t, indent)
    indent = indent or 0
    local prefix = string.rep("  ", indent)
    for k, v in pairs(t) do
      if type(v) == "table" then
        print(prefix .. k .. ":")
        traverse(v, indent + 1)
      else
        print(prefix .. k .. ": " .. tostring(v))
      end
    end
  end
  
  traverse(school)
end
designer()
