-- markdown.lua — Markdown to HTML Converter
local MD = {}

function MD.convert(md)
  local lines = {}
  for line in md:gmatch("[^\r\n]+") do
    table.insert(lines, line)
  end
  
  local html = {}
  local i = 1
  local inCodeBlock = false
  local codeLang = ""
  local inList = false
  local listType = nil
  
  while i <= #lines do
    local line = lines[i]
    
    -- code block
    if line:match("^```") then
      if inCodeBlock then
        table.insert(html, "</code></pre>")
        inCodeBlock = false
        codeLang = ""
      else
        codeLang = line:match("^```(%w*)") or ""
        table.insert(html, '<pre><code class="language-' .. codeLang .. '">')
        inCodeBlock = true
      end
      i = i + 1
    elseif inCodeBlock then
      table.insert(html, MD.escapeHtml(line) .. "\n")
      i = i + 1
    -- headers
    elseif line:match("^###### ") then
      if inList then table.insert(html, "</ul>"); inList = false end
      table.insert(html, "<h6>" .. MD.inline(line:sub(8)) .. "</h6>")
      i = i + 1
    elseif line:match("^##### ") then
      if inList then table.insert(html, "</ul>"); inList = false end
      table.insert(html, "<h5>" .. MD.inline(line:sub(7)) .. "</h5>")
      i = i + 1
    elseif line:match("^#### ") then
      if inList then table.insert(html, "</ul>"); inList = false end
      table.insert(html, "<h4>" .. MD.inline(line:sub(6)) .. "</h4>")
      i = i + 1
    elseif line:match("^### ") then
      if inList then table.insert(html, "</ul>"); inList = false end
      table.insert(html, "<h3>" .. MD.inline(line:sub(5)) .. "</h3>")
      i = i + 1
    elseif line:match("^## ") then
      if inList then table.insert(html, "</ul>"); inList = false end
      table.insert(html, "<h2>" .. MD.inline(line:sub(4)) .. "</h2>")
      i = i + 1
    elseif line:match("^# ") then
      if inList then table.insert(html, "</ul>"); inList = false end
      table.insert(html, "<h1>" .. MD.inline(line:sub(3)) .. "</h1>")
      i = i + 1
    -- blockquote
    elseif line:match("^> ") then
      if inList then table.insert(html, "</ul>"); inList = false end
      local quote = {}
      while i <= #lines and lines[i]:match("^> ") do
        table.insert(quote, lines[i]:sub(3))
        i = i + 1
      end
      table.insert(html, "<blockquote><p>" .. MD.inline(table.concat(quote, " ")) .. "</p></blockquote>")
    -- table
    elseif line:match("^%|") then
      if inList then table.insert(html, "</ul>"); inList = false end
      local tableLines = {}
      while i <= #lines and lines[i]:match("^%|") do
        table.insert(tableLines, lines[i])
        i = i + 1
      end
      table.insert(html, MD.table(tableLines))
    -- unordered list
    elseif line:match("^%-%s") then
      if not inList or listType ~= "ul" then
        if inList then table.insert(html, "</" .. listType .. ">") end
        table.insert(html, "<ul>")
        inList = true
        listType = "ul"
      end
      table.insert(html, "<li>" .. MD.inline(line:sub(3)) .. "</li>")
      i = i + 1
    -- ordered list
    elseif line:match("^%d+%.%s") then
      if not inList or listType ~= "ol" then
        if inList then table.insert(html, "</" .. listType .. ">") end
        table.insert(html, "<ol>")
        inList = true
        listType = "ol"
      end
      local content = line:match("^%d+%.%s(.+)$")
      table.insert(html, "<li>" .. MD.inline(content) .. "</li>")
      i = i + 1
    -- horizontal rule
    elseif line:match("^%-%-%-$") or line:match("^%*%*%*$") then
      if inList then table.insert(html, "</" .. listType .. ">"); inList = false end
      table.insert(html, "<hr>")
      i = i + 1
    -- empty line
    elseif line:match("^%s*$") then
      if inList then table.insert(html, "</" .. listType .. ">"); inList = false end
      i = i + 1
    -- paragraph
    else
      if inList then table.insert(html, "</" .. listType .. ">"); inList = false end
      local para = {line}
      i = i + 1
      while i <= #lines and not lines[i]:match("^%s*$") and
            not lines[i]:match("^#") and not lines[i]:match("^%-") and
            not lines[i]:match("^%d+%.") and not lines[i]:match("^>") and
            not lines[i]:match("^%|") and not lines[i]:match("^```") do
        table.insert(para, lines[i])
        i = i + 1
      end
      table.insert(html, "<p>" .. MD.inline(table.concat(para, " ")) .. "</p>")
    end
  end
  
  if inList then table.insert(html, "</" .. listType .. ">") end
  if inCodeBlock then table.insert(html, "</code></pre>") end
  
  return table.concat(html, "\n")
end

function MD.inline(text)
  -- escape HTML first
  text = MD.escapeHtml(text)
  
  -- images ![alt](url)
  text = text:gsub("!%[([^%]]*)%]%(([^%)]+)%)",
    '<img src="%2" alt="%1">')
  
  -- links [text](url)
  text = text:gsub("%[([^%]]*)%]%(([^%)]+)%)",
    '<a href="%2">%1</a>')
  
  -- bold **text**
  text = text:gsub("%*%*(.-)%*%*", "<strong>%1</strong>")
  
  -- italic *text*
  text = text:gsub("%*(.-)%*", "<em>%1</em>")
  
  -- inline code `code`
  text = text:gsub("`(.-)`", "<code>%1</code>")
  
  -- strikethrough ~~text~~
  text = text:gsub("~~(.-)~~", "<del>%1</del>")
  
  return text
end

function MD.table(lines)
  local html = {"<table>"}
  local isFirst = true
  
  for _, line in ipairs(lines) do
    -- skip separator line (|---|---|)
    if not line:match("^%|[%s%-:|]+%|$") then
      local cells = {}
      for cell in line:gmatch("[^|]+") do
        table.insert(cells, MD.inline(cell:match("^%s*(.-)%s*$")))
      end
      
      local tag = isFirst and "th" or "td"
      table.insert(html, "<tr>")
      for _, cell in ipairs(cells) do
        table.insert(html, "<" .. tag .. ">" .. cell .. "</" .. tag .. ">")
      end
      table.insert(html, "</tr>")
      isFirst = false
    end
  end
  
  table.insert(html, "</table>")
  return table.concat(html, "\n")
end

function MD.escapeHtml(text)
  text = text:gsub("&", "&amp;")
  text = text:gsub("<", "&lt;")
  text = text:gsub(">", "&gt;")
  text = text:gsub('"', "&quot;")
  return text
end

function MD.convertFile(inputPath, outputPath)
  local f = io.open(inputPath, "r")
  if not f then return false, "cannot open input" end
  local content = f:read("*a")
  f:close()
  
  local html = MD.convert(content)
  
  -- add HTML wrapper
  local fullHtml = [[<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Markdown Output</title>
<style>
body { font-family: sans-serif; max-width: 800px; margin: 40px auto; padding: 0 20px; }
code { background: #f4f4f4; padding: 2px 6px; border-radius: 3px; }
pre { background: #f4f4f4; padding: 15px; border-radius: 5px; overflow-x: auto; }
table { border-collapse: collapse; width: 100%; }
th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
th { background: #f4f4f4; }
blockquote { border-left: 4px solid #ddd; margin: 0; padding-left: 20px; color: #666; }
</style>
</head>
<body>
]] .. html .. [[
</body>
</html>]]
  
  local out = io.open(outputPath or "output.html", "w")
  if not out then return false, "cannot open output" end
  out:write(fullHtml)
  out:close()
  return true
end

return MD
