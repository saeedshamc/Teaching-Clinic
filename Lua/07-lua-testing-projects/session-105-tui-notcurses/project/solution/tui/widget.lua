-- tui/widget.lua — Base widget class
local Widget = {}
Widget.__index = Widget

function Widget.new(opts)
  opts = opts or {}
  return setmetatable({
    width = opts.width or 20,
    height = opts.height or 1,
    pos = {row=1, col=1},
    focusable = opts.focusable or false,
    visible = true,
  }, Widget)
end

function Widget:render()
  local lines = {}
  for i = 1, self.height do
    lines[i] = string.rep(" ", self.width)
  end
  return lines
end

function Widget:handleKey(key)
  -- override in subclasses
end

function Widget:setPosition(row, col)
  self.pos = {row=row, col=col}
end

function Widget:show()
  self.visible = true
end

function Widget:hide()
  self.visible = false
end

return Widget
