-- tui/ansi.lua — ANSI escape codes
local ANSI = {}

function ANSI.reset() return "\27[0m" end
function ANSI.bold() return "\27[1m" end
function ANSI.dim() return "\27[2m" end
function ANSI.italic() return "\27[3m" end
function ANSI.underline() return "\27[4m" end
function ANSI.inverse() return "\27[7m" end

function ANSI.fg(color)
  local colors = {
    black=30, red=31, green=32, yellow=33,
    blue=34, magenta=35, cyan=36, white=37,
  }
  return "\27[" .. (colors[color] or 37) .. "m"
end

function ANSI.bg(color)
  local colors = {
    black=40, red=41, green=42, yellow=43,
    blue=44, magenta=45, cyan=46, white=47,
  }
  return "\27[" .. (colors[color] or 47) .. "m"
end

function ANSI.fgBright(color)
  local colors = {
    black=90, red=91, green=92, yellow=93,
    blue=94, magenta=95, cyan=96, white=97,
  }
  return "\27[" .. (colors[color] or 97) .. "m"
end

function ANSI.bgBlue(text) return ANSI.bg("blue") .. text .. ANSI.reset() end
function ANSI.bold(text) return "\27[1m" .. text .. ANSI.reset() end

function ANSI.cursorHome() return "\27[H" end
function ANSI.cursorTo(row, col) return "\27[" .. row .. ";" .. col .. "H" end
function ANSI.clear() return "\27[2J\27[H" end
function ANSI.clearLine() return "\27[2K" end
function ANSI.hideCursor() return "\27[?25l" end
function ANSI.showCursor() return "\27[?25h" end

return ANSI
