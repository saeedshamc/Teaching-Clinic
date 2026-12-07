-- csv_processor.lua — CSV Processor (capstone)
local CSV = {}
CSV.__index = CSV

function CSV.new()
  return setmetatable({}, CSV)
end

-- Parse a single CSV line handling quoted fields
function CSV:parseLine(line)
  local fields = {}
  local i = 1
  local len = #line
  while i <= len do
    -- skip whitespace
    while i <= len and line:sub(i,i) == " " do i = i + 1 end
    if i > len then break end
    
    local field
    if line:sub(i,i) == '"' then
      -- quoted field
      i = i + 1
      local parts = {}
      while i <= len do
        local c = line:sub(i,i)
        if c == '"' then
          if line:sub(i+1,i+1) == '"' then
            table.insert(parts, '"')
            i = i + 2
          else
            i = i + 1
            break
          end
        else
          table.insert(parts, c)
          i = i + 1
        end
      end
      field = table.concat(parts)
    else
      -- unquoted field
      local start = i
      while i <= len and line:sub(i,i) ~= "," do i = i + 1 end
      field = line:sub(start, i-1)
    end
    
    table.insert(fields, field)
    -- skip comma
    while i <= len and line:sub(i,i) == "," do i = i + 1 end
  end
  return fields
end

function CSV:readFile(path)
  local f = io.open(path, "r")
  if not f then return {} end
  local lines = {}
  for line in f:lines() do
    table.insert(lines, line)
  end
  f:close()
  if #lines == 0 then return {} end
  
  local headers = self:parseLine(lines[1])
  local data = {}
  for i = 2, #lines do
    local fields = self:parseLine(lines[i])
    local row = {}
    for j, header in ipairs(headers) do
      row[header] = fields[j] or ""
    end
    table.insert(data, row)
  end
  return data
end

function CSV:stats(data, field)
  local values = {}
  for _, row in ipairs(data) do
    local v = tonumber(row[field])
    if v then table.insert(values, v) end
  end
  if #values == 0 then print("no numeric data for " .. field) return end
  
  local sum, min, max = 0, values[1], values[1]
  for _, v in ipairs(values) do
    sum = sum + v
    if v < min then min = v end
    if v > max then max = v end
  end
  
  table.sort(values)
  local median
  if #values % 2 == 0 then
    median = (values[#values/2] + values[#values/2 + 1]) / 2
  else
    median = values[math.floor(#values/2) + 1]
  end
  
  print("\nStats for " .. field .. ":")
  print("  count:", #values)
  print("  sum:", sum)
  print(string.format("  avg: %.2f", sum / #values))
  print("  min:", min, "max:", max)
  print("  median:", median)
end

function CSV:filter(data, predicate)
  local result = {}
  for _, row in ipairs(data) do
    if predicate(row) then table.insert(result, row) end
  end
  return result
end

function CSV:sort(data, field, ascending)
  ascending = ascending ~= false
  table.sort(data, function(a, b)
    local va = tonumber(a[field]) or a[field] or ""
    local vb = tonumber(b[field]) or b[field] or ""
    if ascending then return va < vb else return va > vb end
  end)
end

function CSV:toJSON(data)
  local parts = {"["}
  for i, row in ipairs(data) do
    local fields = {}
    for k, v in pairs(row) do
      table.insert(fields, string.format('"%s":"%s"', k, tostring(v):gsub('"', '\\"')))
    end
    table.insert(parts, "{" .. table.concat(fields, ",") .. "}")
    if i < #data then table.insert(parts, ",") end
  end
  table.insert(parts, "]")
  return table.concat(parts)
end

function CSV:toTable(data)
  if #data == 0 then return {} end
  local headers = {}
  for k in pairs(data[1]) do table.insert(headers, k) end
  table.sort(headers)
  
  local result = {}
  table.insert(result, table.concat(headers, "\t"))
  for _, row in ipairs(data) do
    local vals = {}
    for _, h in ipairs(headers) do
      table.insert(vals, tostring(row[h] or ""))
    end
    table.insert(result, table.concat(vals, "\t"))
  end
  return table.concat(result, "\n")
end

return CSV
