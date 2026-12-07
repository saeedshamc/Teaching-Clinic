-- score_manager.lua — Game Score Manager
local ScoreManager = {}
ScoreManager.__index = ScoreManager

function ScoreManager.new(fs)
  return setmetatable({
    fs = fs,
    scores = {},
    stats = {
      gamesPlayed = 0,
      totalScore = 0,
      bestScore = 0,
      wins = 0,
      losses = 0,
    },
    settings = {
      musicVolume = 80,
      sfxVolume = 100,
      difficulty = "normal",
      fullscreen = false,
    },
  }, ScoreManager)
end

function ScoreManager:addScore(name, score, won)
  table.insert(self.scores, {
    name = name,
    score = score,
    date = os.date("%Y-%m-%d %H:%M:%S"),
    won = won or false,
  })
  
  -- sort descending
  table.sort(self.scores, function(a, b) return a.score > b.score end)
  
  -- keep top 100
  while #self.scores > 100 do
    table.remove(self.scores)
  end
  
  -- update stats
  self.stats.gamesPlayed = self.stats.gamesPlayed + 1
  self.stats.totalScore = self.stats.totalScore + score
  if score > self.stats.bestScore then
    self.stats.bestScore = score
  end
  if won then
    self.stats.wins = self.stats.wins + 1
  else
    self.stats.losses = self.stats.losses + 1
  end
end

function ScoreManager:getTopScores(n)
  n = n or 10
  local result = {}
  for i = 1, math.min(n, #self.scores) do
    table.insert(result, self.scores[i])
  end
  return result
end

function ScoreManager:getStats()
  local avg = 0
  if self.stats.gamesPlayed > 0 then
    avg = self.stats.totalScore / self.stats.gamesPlayed
  end
  return {
    gamesPlayed = self.stats.gamesPlayed,
    totalScore = self.stats.totalScore,
    bestScore = self.stats.bestScore,
    averageScore = math.floor(avg * 100) / 100,
    wins = self.stats.wins,
    losses = self.stats.losses,
    winRate = self.stats.gamesPlayed > 0 and
      (self.stats.wins / self.stats.gamesPlayed * 100) or 0,
  }
end

function ScoreManager:getSettings()
  return self.settings
end

function ScoreManager:setSetting(key, value)
  self.settings[key] = value
end

-- === Save/Load ===
function ScoreManager:save()
  -- save scores
  local scoreData = {scores = self.scores, stats = self.stats}
  self.fs:write("scores.json", self:encode(scoreData))
  
  -- save settings
  self.fs:write("settings.json", self:encode(self.settings))
end

function ScoreManager:load()
  local scoreStr = self.fs:read("scores.json")
  if scoreStr then
    local data = self:decode(scoreStr)
    if data then
      self.scores = data.scores or {}
      self.stats = data.stats or self.stats
    end
  end
  
  local settingsStr = self.fs:read("settings.json")
  if settingsStr then
    local s = self:decode(settingsStr)
    if s then self.settings = s end
  end
end

-- simple JSON encode/decode (برای demo)
function ScoreManager:encode(t)
  -- minimal JSON encoder
  local parts = {}
  if type(t) ~= "table" then return tostring(t) end
  
  local isArray = true
  for k in pairs(t) do
    if type(k) ~= "number" then isArray = false break end
  end
  
  if isArray then
    for _, v in ipairs(t) do table.insert(parts, self:encode(v)) end
    return "[" .. table.concat(parts, ",") .. "]"
  else
    for k, v in pairs(t) do
      local val
      if type(v) == "string" then val = '"' .. v .. '"'
      elseif type(v) == "boolean" then val = tostring(v)
      elseif type(v) == "table" then val = self:encode(v)
      else val = tostring(v) end
      table.insert(parts, '"' .. k .. '":' .. val)
    end
    return "{" .. table.concat(parts, ",") .. "}"
  end
end

function ScoreManager:decode(str)
  -- minimal JSON decoder — در real از cjson استفاده کنید
  -- اینجا فقط ساختار را برمی‌گردانیم
  return nil  -- stub
end

return ScoreManager
