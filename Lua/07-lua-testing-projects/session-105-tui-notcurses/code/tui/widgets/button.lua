-- tui/widgets/button.lua — Button widget
local Widget = require("tui.widget")

local Button = setmetatable({}, {__index = Widget})
Button.__index = Button

function Button.new(opts)
  opts = opts or {}
  local self = Widget.new(opts)
  setmetatable(self, Button)
  self.text = opts.text or "Button"
  self.onClick = opts.onClick
  self.width = opts.width or (#self.text + 4)
  self.height = 1
  self.focusable = true
  self.focused = false
  return self
end

function Button:handleKey(key)
  if key == "enter" or key == " " then
    if self.onClick then
      self.onClick()
    end
  end
end

function Button:render()
  local text = "[ " .. self.text .. " ]"
  if self.focused then
    text = "\27[7m" .. text .. "\27[0m"  -- inverse
  end
  while #text < self.width do
    text = " " .. text .. " "
  end
  return {text:sub(1, self.width)}
end

return Button
