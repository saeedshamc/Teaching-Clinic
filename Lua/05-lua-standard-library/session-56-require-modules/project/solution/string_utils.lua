-- پروژهٔ جلسه ۵۶ — Utility Library
local function trim(s)
  return s:match("^%s*(.-)%s*$")
end
local function split(s, sep)
  local result = {}
  for part in s:gmatch("([^" .. sep .. "]+)") do
    table.insert(result, part)
  end
  return result
end
local function startsWith(s, prefix)
  return s:sub(1, #prefix) == prefix
end
local function endsWith(s, suffix)
  return s:sub(-#suffix) == suffix
end

local M = {trim=trim, split=split, startsWith=startsWith, endsWith=endsWith}
return M
