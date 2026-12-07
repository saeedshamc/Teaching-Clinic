-- report_formatter.lua — Report Formatter
local Formatter = {}
Formatter.__index = Formatter

function Formatter.new(columns)
  -- columns: {name, width, align, format}
  return setmetatable({columns=columns, rows={}}, Formatter)
end

function Formatter:addRow(row)
  table.insert(self.rows, row)
end

function Formatter:render()
  local lines = {}
  -- header
  local header = {}
  for _, col in ipairs(self.columns) do
    local hcol = {width = col.width, align = col.align}
    table.insert(header, self:formatCell(col.name, hcol))
  end
  table.insert(lines, table.concat(header, " | "))
  table.insert(lines, string.rep("-", #lines[1]))
  -- rows
  for _, row in ipairs(self.rows) do
    local line = {}
    for i, col in ipairs(self.columns) do
      table.insert(line, self:formatCell(row[col.name], col))
    end
    table.insert(lines, table.concat(line, " | "))
  end
  return table.concat(lines, "\n")
end

function Formatter:formatCell(value, col)
  value = value or ""
  local fmt = col.format or "%s"
  local str = string.format(fmt, value)
  local width = col.width or 10
  if col.align == "right" then
    return string.format("%" .. width .. "s", str)
  elseif col.align == "center" then
    local pad = width - #str
    local left = math.floor(pad / 2)
    return string.rep(" ", left) .. str .. string.rep(" ", pad - left)
  else
    return string.format("%-" .. width .. "s", str)
  end
end

return Formatter
