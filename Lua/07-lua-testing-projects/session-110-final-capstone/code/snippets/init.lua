-- snippets/init.lua — Snippet Manager
local SnippetManager = {}
SnippetManager.__index = SnippetManager

local Snippet = require("snippets.core.snippet")
local Database = require("snippets.core.database")
local Search = require("snippets.core.search")
local Tags = require("snippets.core.tags")
local Export = require("snippets.plugins.export")
local Stats = require("snippets.plugins.stats")

function SnippetManager.new(opts)
  opts = opts or {}
  return setmetatable({
    dataFile = opts.dataFile or "snippets.json",
    snippets = {},
    nextId = 1,
    db = Database.new(opts.dataFile),
    searchEngine = Search.new(),
    tags = Tags.new(),
    exportEngine = Export.new(),
    statsEngine = Stats.new(),
  }, SnippetManager)
end

function SnippetManager:add(data)
  local snippet = Snippet.new(data)
  snippet.id = self.nextId
  self.nextId = self.nextId + 1
  
  table.insert(self.snippets, snippet)
  self.db:save(self.snippets)
  
  -- update search index
  self.searchEngine:index(snippet)
  
  -- update tags
  for _, tag in ipairs(snippet.tags) do
    self.tags:add(tag, snippet.id)
  end
  
  return snippet
end

function SnippetManager:get(id)
  for _, s in ipairs(self.snippets) do
    if s.id == id then return s end
  end
  return nil
end

function SnippetManager:update(id, data)
  local snippet = self:get(id)
  if not snippet then return nil end
  
  -- update fields
  for k, v in pairs(data) do
    snippet[k] = v
  end
  snippet.updatedAt = os.time()
  
  self.db:save(self.snippets)
  self.searchEngine:index(snippet)
  
  return snippet
end

function SnippetManager:delete(id)
  for i, s in ipairs(self.snippets) do
    if s.id == id then
      table.remove(self.snippets, i)
      self.db:save(self.snippets)
      self.searchEngine:remove(id)
      return true
    end
  end
  return false
end

function SnippetManager:list()
  return self.snippets
end

function SnippetManager:search(criteria)
  return self.searchEngine:search(self.snippets, criteria)
end

function SnippetManager:export(format)
  return self.exportEngine:export(self.snippets, format)
end

function SnippetManager:stats()
  return self.statsEngine:calculate(self.snippets)
end

function SnippetManager:load()
  self.snippets = self.db:load() or {}
  self.nextId = #self.snippets + 1
  
  -- rebuild indexes
  for _, s in ipairs(self.snippets) do
    self.searchEngine:index(s)
    for _, tag in ipairs(s.tags or {}) do
      self.tags:add(tag, s.id)
    end
  end
end

return SnippetManager
