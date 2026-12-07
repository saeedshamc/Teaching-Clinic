-- tui/widgets/list.lua — List widget
local Widget = require("tui.widget")

local List = setmetatable({}, {__index = Widget})
List.__index = List

function List.new(opts)
  opts = opts or {}
  local self = Widget.new(opts)
  setmetatable(self, List)
  self.items = opts.items or {}
  self.selected = 1
  self.height = opts.height or 5
  self.width = opts.width or 20
  self.focusable = true
  return self
end

function List:getSelected()
  return self.items[self.selected]
end

function List:handleKey(key)
  if key == "up" then
    self.selected = math.max(1, self.selected - 1)
  elseif key == "down" then
    self.selected = math.min(#self.items, self.selected + 1)
  elseif key == "enter" then
    -- selection handled by parent
  end
end

function List:render()
  local lines = {}
  for i = 1, math.min(self.height, #self.items) do
    local item = self.items[i]
    local prefix = (i == self.selected) and "> " or "  "
    local line = prefix .. item
    while #line < self.width do line = line .. " " end
    lines[i] = line:sub(1, self.width)
  end
  -- fill remaining height
  for i = #lines + 1, self.height do
    lines[i] = string.rep(" ", self.width)
  end
  return lines
end

return List
