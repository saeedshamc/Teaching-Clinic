# پاسخ تمرین‌های جلسه ۱۰۷

## آسان
```lua
local Checkbox = setmetatable({}, {__index = Widget})
function Checkbox.new(opts)
  local self = Widget.new(opts)
  setmetatable(self, Checkbox)
  self.checked = false
  return self
end
function Checkbox:render()
  local mark = self.checked and "[x]" or "[ ]"
  return {mark .. " " .. (self.label or "")}
end
```

### ۲. رنگ‌ها
```lua
ANSI.fg("red") .. "Error" .. ANSI.reset()
ANSI.bg("green") .. "Success" .. ANSI.reset()
```

## سخت
```lua
-- real notcurses binding (نیاز به C library)
local notcurses = require("notcurses")
function TUI.renderNotcurses(app)
  local nc = notcurses.init()
  -- render to notcurses plane
end
```
