-- logger.lua — Logger module
local M = {
  _level = "info",
  _file = nil,
  _levels = {debug=1, info=2, warn=3, error=4},
}

function M.setLevel(level)
  if M._levels[level] then M._level = level end
end

function M.setFile(path)
  M._file = io.open(path, "a")
end

local function log(level, msg)
  if M._levels[level] < M._levels[M._level] then return end
  local line = string.format("[%s] %s: %s", os.date("%H:%M:%S"), level:upper(), msg)
  print(line)
  if M._file then M._file:write(line .. "\n"); M._file:flush() end
end

function M.debug(msg) log("debug", msg) end
function M.info(msg) log("info", msg) end
function M.warn(msg) log("warn", msg) end
function M.error(msg) log("error", msg) end

return M
