-- جلسه ۸۸ — Capstone: Game Score Manager
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

-- شبیه‌سازی love.filesystem با io
local FS = {}
FS.__index = FS

function FS.new(dir)
  return setmetatable({dir=dir or ".", files={}}, FS)
end

function FS:write(path, data)
  local f = io.open(self.dir .. "/" .. path, "w")
  if f then f:write(data); f:close() end
end

function FS:read(path)
  local f = io.open(self.dir .. "/" .. path, "r")
  if f then local d = f:read("*a"); f:close(); return d end
end

function FS:exists(path)
  local f = io.open(self.dir .. "/" .. path, "r")
  if f then f:close(); return true end
  return false
end

function FS:list()
  -- شبیه‌سازی — در real از lfs استفاده می‌شود
  return {}
end

local ScoreManager = require("score_manager")

print("=== Game Score Manager ===")

local fs = FS.new("savegame")
local sm = ScoreManager.new(fs)

print("\nAdding scores:")
sm:addScore("Ali", 1500)
sm:addScore("Sara", 2300)
sm:addScore("Reza", 1800)
sm:addScore("Maryam", 3100)
sm:addScore("Hassan", 950)

print("\nTop 3:")
for i, entry in ipairs(sm:getTopScores(3)) do
  print(string.format("  %d. %s — %d", i, entry.name, entry.score))
end

print("\nPlayer stats:")
print("  games played:", sm:getStats().gamesPlayed)
print("  total score:", sm:getStats().totalScore)
print("  best score:", sm:getStats().bestScore)
print("  average:", sm:getStats().averageScore)

print("\nSave/load test:")
sm:save()
sm:load()  -- reload from file
print("  after reload, top score:", sm:getTopScores(1)[1].name)

print("\nSESSION88-OK")
