-- snippets/plugins/stats.lua — Statistics plugin
local Stats = {}
Stats.__index = Stats

function Stats.new()
  return setmetatable({}, Stats)
end

function Stats:calculate(snippets)
  local stats = {
    total = #snippets,
    byLanguage = {},
    byTag = {},
    favorites = 0,
    totalCodeLines = 0,
  }
  
  for _, s in ipairs(snippets) do
    -- by language
    stats.byLanguage[s.language] = (stats.byLanguage[s.language] or 0) + 1
    
    -- by tag
    for _, tag in ipairs(s.tags or {}) do
      stats.byTag[tag] = (stats.byTag[tag] or 0) + 1
    end
    
    -- favorites
    if s.favorite then
      stats.favorites = stats.favorites + 1
    end
    
    -- code lines
    for _ in s.code:gmatch("\n") do
      stats.totalCodeLines = stats.totalCodeLines + 1
    end
    stats.totalCodeLines = stats.totalCodeLines + 1
  end
  
  return stats
end

return Stats
