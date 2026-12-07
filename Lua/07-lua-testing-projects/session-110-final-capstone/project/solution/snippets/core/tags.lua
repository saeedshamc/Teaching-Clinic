-- snippets/core/tags.lua — Tag management
local Tags = {}
Tags.__index = Tags

function Tags.new()
  return setmetatable({
    tags = {},  -- tag -> {snippetIds}
  }, Tags)
end

function Tags:add(tag, snippetId)
  if not self.tags[tag] then
    self.tags[tag] = {}
  end
  self.tags[tag][snippetId] = true
end

function Tags:remove(tag, snippetId)
  if self.tags[tag] then
    self.tags[tag][snippetId] = nil
  end
end

function Tags:getSnippets(tag)
  return self.tags[tag] or {}
end

function Tags:getAll()
  local result = {}
  for tag in pairs(self.tags) do
    table.insert(result, tag)
  end
  return result
end

function Tags:count()
  local n = 0
  for _ in pairs(self.tags) do n = n + 1 end
  return n
end

return Tags
