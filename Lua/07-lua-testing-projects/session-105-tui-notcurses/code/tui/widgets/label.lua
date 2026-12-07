-- tui/widgets/label.lua — Label widget
local Widget = require("tui.widget")

local Label = setmetatable({}, {__index = Widget})
Label.__index = Label

function Label.new(opts)
  opts = opts or {}
  local self = Widget.new(opts)
  setmetatable(self, Label)
  self.text = opts.text or ""
  self.style = opts.style or "normal"
  self.width = opts.width or #self.text
  self.height = opts.height or 1
  return self
end

function Label:render()
  local text = self.text
  if self.style == "bold" then
    text = "\27[1m" .. text .. "\27[0m"
  elseif self.style == "dim" then
    text = "\27[2m" .. text .. "\27[0m"
  end
  return {text}
end

return Label
