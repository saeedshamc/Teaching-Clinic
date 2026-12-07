-- tui/widgets/progress.lua — Progress bar widget
local Widget = require("tui.widget")

local Progress = setmetatable({}, {__index = Widget})
Progress.__index = Progress

function Progress.new(opts)
  opts = opts or {}
  local self = Widget.new(opts)
  setmetatable(self, Progress)
  self.value = opts.value or 0
  self.max = opts.max or 100
  self.width = opts.width or 20
  self.height = 1
  return self
end

function Progress:getValue()
  return self.value
end

function Progress:setValue(v)
  self.value = math.max(0, math.min(self.max, v))
end

function Progress:render()
  local pct = self.value / self.max
  local filled = math.floor(self.width * pct)
  local bar = string.rep("#", filled) .. string.rep("-", self.width - filled)
  local text = "[" .. bar .. "] " .. self.value .. "%"
  return {text}
end

return Progress
