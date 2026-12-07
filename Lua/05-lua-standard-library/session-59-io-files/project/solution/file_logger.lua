-- file_logger.lua — File Logger
local Logger = {}
Logger.__index = Logger

function Logger.new(path, maxLines)
  return setmetatable({
    path = path or "app.log",
    maxLines = maxLines or 100,
    lines = 0,
    level = "info",
    _levels = {debug=1, info=2, warn=3, error=4},
  }, Logger)
end

function Logger:open()
  self.file = io.open(self.path, "a+")
  if self.file then
    -- count existing lines
    self.file:seek("end")
    local size = self.file:seek()
    self.file:seek("set", 0)
    for _ in self.file:lines() do self.lines = self.lines + 1 end
    self.file:seek("end")
  end
end

function Logger:rotate()
  if self.file then self.file:close() end
  self.path = self.path:gsub("(%..+)$", "_" .. os.time() .. "%1")
  self.lines = 0
  self:open()
end

local function write(self, level, msg)
  if self._levels[level] < self._levels[self.level] then return end
  if self.lines >= self.maxLines then self:rotate() end
  local line = string.format("[%s] [%s] %s\n",
    os.date("%Y-%m-%d %H:%M:%S"), level:upper(), msg)
  if self.file then
    self.file:write(line)
    self.file:flush()
  end
  self.lines = self.lines + 1
end

function Logger:debug(msg) write(self, "debug", msg) end
function Logger:info(msg) write(self, "info", msg) end
function Logger:warn(msg) write(self, "warn", msg) end
function Logger:error(msg) write(self, "error", msg) end
function Logger:close() if self.file then self.file:close() end end

return Logger
