-- tui/widgets/input.lua — Text input widget
local Widget = require("tui.widget")

local Input = setmetatable({}, {__index = Widget})
Input.__index = Input

function Input.new(opts)
  opts = opts or {}
  local self = Widget.new(opts)
  setmetatable(self, Input)
  self.value = ""
  self.placeholder = opts.placeholder or ""
  self.width = opts.width or 20
  self.height = 1
  self.focusable = true
  self.cursorPos = 1
  return self
end

function Input:getValue()
  return self.value
end

function Input:setValue(v)
  self.value = v
  self.cursorPos = #v + 1
end

function Input:handleKey(key)
  if key == "backspace" then
    if self.cursorPos > 1 then
      self.value = self.value:sub(1, self.cursorPos - 2) .. self.value:sub(self.cursorPos)
      self.cursorPos = self.cursorPos - 1
    end
  elseif key == "left" then
    self.cursorPos = math.max(1, self.cursorPos - 1)
  elseif key == "right" then
    self.cursorPos = math.min(#self.value + 1, self.cursorPos + 1)
  elseif key == "enter" then
    -- submit handled by parent
  elseif #key == 1 then
    -- insert character
    self.value = self.value:sub(1, self.cursorPos - 1) .. key .. self.value:sub(self.cursorPos)
    self.cursorPos = self.cursorPos + 1
  end
end

function Input:render()
  local display = self.value
  if display == "" then
    display = "\27[2m" .. self.placeholder .. "\27[0m"
  end
  
  -- cursor
  local cursor = "_"
  if self.value ~= "" then
    display = self.value:sub(1, self.cursorPos - 1) .. cursor .. self.value:sub(self.cursorPos)
  else
    display = cursor .. display
  end
  
  -- pad to width
  while #display < self.width do
    display = display .. " "
  end
  
  return {display:sub(1, self.width)}
end

return Input
