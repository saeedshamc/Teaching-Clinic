-- snippets/core/search.lua — Search engine
local Search = {}
Search.__index = Search

function Search.new()
  return setmetatable({
    tagIndex = {},  -- tag -> {snippetIds}
    textIndex = {},  -- word -> {snippetIds}
  }, Search)
end

function Search:index(snippet)
  -- index tags
  for _, tag in ipairs(snippet.tags or {}) do
    if not self.tagIndex[tag] then self.tagIndex[tag] = {} end
    self.tagIndex[tag][snippet.id] = true
  end
  
  -- index text (title + code)
  local text = (snippet.title or "") .. " " .. (snippet.code or "")
  for word in text:lower():gmatch("%w+") do
    if not self.textIndex[word] then self.textIndex[word] = {} end
    self.textIndex[word][snippet.id] = true
  end
end

function Search:remove(id)
  for tag, ids in pairs(self.tagIndex) do
    ids[id] = nil
  end
  for word, ids in pairs(self.textIndex) do
    ids[id] = nil
  end
end

function Search:search(snippets, criteria)
  criteria = criteria or {}
  local results = {}
  
  for _, snippet in ipairs(snippets) do
    local match = true
    
    -- filter by tag
    if criteria.tag then
      match = snippet:hasTag(criteria.tag)
    end
    
    -- filter by language
    if match and criteria.language then
      match = snippet.language == criteria.language
    end
    
    -- filter by query (text search)
    if match and criteria.query then
      local query = criteria.query:lower()
      local text = (snippet.title .. " " .. snippet.code):lower()
      match = text:find(query, 1, true) ~= nil
    end
    
    -- filter by favorite
    if match and criteria.favorite ~= nil then
      match = snippet.favorite == criteria.favorite
    end
    
    if match then
      table.insert(results, snippet)
    end
  end
  
  return results
end

return Search
