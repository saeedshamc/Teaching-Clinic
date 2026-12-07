-- snippets/plugins/export.lua — Export plugin
local Export = {}
Export.__index = Export

function Export.new()
  return setmetatable({}, Export)
end

function Export:export(snippets, format)
  format = format or "json"
  
  if format == "json" then
    return self:toJSON(snippets)
  elseif format == "markdown" then
    return self:toMarkdown(snippets)
  elseif format == "html" then
    return self:toHTML(snippets)
  elseif format == "txt" then
    return self:toText(snippets)
  else
    return "Unknown format: " .. format
  end
end

function Export:toJSON(snippets)
  local parts = {"["}
  for i, s in ipairs(snippets) do
    local entry = string.format(
      '{"id":%d,"title":"%s","language":"%s","tags":[%s]}',
      s.id, s.title, s.language,
      table.concat(s.tags, ",")
    )
    table.insert(parts, entry)
    if i < #snippets then table.insert(parts, ",") end
  end
  table.insert(parts, "]")
  return table.concat(parts)
end

function Export:toMarkdown(snippets)
  local lines = {"# Snippets Export\n"}
  for _, s in ipairs(snippets) do
    table.insert(lines, "## " .. s.title)
    table.insert(lines, "Language: " .. s.language)
    table.insert(lines, "Tags: " .. table.concat(s.tags, ", "))
    table.insert(lines, "```" .. s.language)
    table.insert(lines, s.code)
    table.insert(lines, "```")
    table.insert(lines, "")
  end
  return table.concat(lines, "\n")
end

function Export:toHTML(snippets)
  local lines = {"<html><body>", "<h1>Snippets</h1>"}
  for _, s in ipairs(snippets) do
    table.insert(lines, "<div class='snippet'>")
    table.insert(lines, "<h2>" .. s.title .. "</h2>")
    table.insert(lines, "<p>Language: " .. s.language .. "</p>")
    table.insert(lines, "<pre><code>" .. s.code .. "</code></pre>")
    table.insert(lines, "</div>")
  end
  table.insert(lines, "</body></html>")
  return table.concat(lines, "\n")
end

function Export:toText(snippets)
  local lines = {}
  for _, s in ipairs(snippets) do
    table.insert(lines, "=== " .. s.title .. " ===")
    table.insert(lines, "Language: " .. s.language)
    table.insert(lines, "Tags: " .. table.concat(s.tags, ", "))
    table.insert(lines, "")
    table.insert(lines, s.code)
    table.insert(lines, "")
  end
  return table.concat(lines, "\n")
end

return Export
