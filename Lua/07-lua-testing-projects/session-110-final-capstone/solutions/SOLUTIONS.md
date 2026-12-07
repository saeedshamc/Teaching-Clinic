# پاسخ تمرین‌های جلسهٔ پایانی

## آسان
```lua
-- snippets/plugins/import.lua
local Import = {}
function Import:fromFile(manager, filename)
  local f = io.open(filename, "r")
  if not f then return false end
  local content = f:read("*a")
  f:close()
  -- parse and add snippets
end
return Import
```

### ۲. Export format جدید
```lua
function Export:toYAML(snippets)
  local lines = {}
  for _, s in ipairs(snippets) do
    table.insert(lines, "- title: " .. s.title)
    table.insert(lines, "  language: " .. s.language)
    table.insert(lines, "  code: |")
    table.insert(lines, "    " .. s.code:gsub("\n", "\n    "))
  end
  return table.concat(lines, "\n")
end
```

## سخت
```lua
-- full-text search با ranking
function Search:rankedSearch(snippets, query)
  local results = {}
  for _, s in ipairs(snippets) do
    local score = 0
    if s.title:lower():find(query:lower()) then score = score + 10 end
    if s.code:lower():find(query:lower()) then score = score + 5 end
    for _, tag in ipairs(s.tags) do
      if tag:lower():find(query:lower()) then score = score + 3 end
    end
    if score > 0 then table.insert(results, {snippet=s, score=score}) end
  end
  table.sort(results, function(a,b) return a.score > b.score end)
  return results
end
```
