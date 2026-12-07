-- snippets/core/snippet.lua — Snippet class
local Snippet = {}
Snippet.__index = Snippet

function Snippet.new(data)
  data = data or {}
  return setmetatable({
    id = data.id,
    title = data.title or "Untitled",
    code = data.code or "",
    language = data.language or "text",
    tags = data.tags or {},
    createdAt = data.createdAt or os.time(),
    updatedAt = data.updatedAt or os.time(),
    favorite = data.favorite or false,
  }, Snippet)
end

function Snippet:addTag(tag)
  if not self:hasTag(tag) then
    table.insert(self.tags, tag)
  end
end

function Snippet:removeTag(tag)
  for i, t in ipairs(self.tags) do
    if t == tag then
      table.remove(self.tags, i)
      return true
    end
  end
  return false
end

function Snippet:hasTag(tag)
  for _, t in ipairs(self.tags) do
    if t == tag then return true end
  end
  return false
end

function Snippet:toString()
  return string.format("[%d] %s (%s)", self.id, self.title, self.language)
end

return Snippet
