-- tui/init.lua — TUI framework
local TUI = {}

local ANSI = require("tui.ansi")
local Widget = require("tui.widget")

TUI.Label = require("tui.widgets.label")
TUI.Input = require("tui.widgets.input")
TUI.Button = require("tui.widgets.button")
TUI.List = require("tui.widgets.list")
TUI.Progress = require("tui.widgets.progress")

function TUI.new(opts)
  opts = opts or {}
  local app = {
    title = opts.title or "TUI App",
    width = opts.width or 80,
    height = opts.height or 24,
    widgets = {},
    focused = nil,
  }
  
  function app:addWidget(widget, pos)
    widget.pos = pos or {row=1, col=1}
    table.insert(self.widgets, widget)
    return widget
  end
  
  function app:render()
    local lines = {}
    
    -- clear screen
    table.insert(lines, ANSI.clear())
    table.insert(lines, ANSI.cursorHome())
    
    -- title bar
    local titleBar = string.rep("=", self.width)
    table.insert(lines, ANSI.bgBlue(ANSI.bold(self.title)))
    table.insert(lines, "\n")
    table.insert(lines, titleBar)
    table.insert(lines, "\n")
    
    -- render widgets
    local grid = {}
    for row = 1, self.height do
      grid[row] = {}
      for col = 1, self.width do
        grid[row][col] = " "
      end
    end
    
    for _, widget in ipairs(self.widgets) do
      local rendered = widget:render()
      local row = widget.pos.row
      local col = widget.pos.col
      
      for i, line in ipairs(rendered) do
        for j = 1, #line do
          local ch = line:sub(j, j)
          if row + i - 1 <= self.height and col + j - 1 <= self.width then
            grid[row + i - 1][col + j - 1] = ch
          end
        end
      end
    end
    
    -- output grid
    for row = 1, self.height do
      local line = ""
      for col = 1, self.width do
        line = line .. grid[row][col]
      end
      table.insert(lines, line)
      if row < self.height then table.insert(lines, "\n") end
    end
    
    return table.concat(lines)
  end
  
  function app:handleKey(key)
    if self.focused then
      self.focused:handleKey(key)
    else
      -- find focusable widget
      for _, w in ipairs(self.widgets) do
        if w.focusable then
          self.focused = w
          break
        end
      end
    end
  end
  
  return app
end

return TUI
