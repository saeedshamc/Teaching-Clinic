-- پروژهٔ جلسه ۹۷ — Static Site Generator
local MD = require("markdown")

-- ساختار سایت
local site = {
  title = "My Lua Blog",
  pages = {},
  nav = {},
}

-- صفحات
local pages = {
  {file="index.md", title="Home", content=[[
# Welcome to My Blog

This is a **Lua-powered** static site.

## Posts

- [Getting Started](posts/getting-started.md)
- [Advanced Lua](posts/advanced-lua.md)
]]},
  {file="about.md", title="About", content=[[
# About Me

I'm a Lua developer.

## Skills

- Lua programming
- Game development
- System scripting
]]},
}

-- template
local function renderPage(title, content, nav)
  return [[<!DOCTYPE html>
<html>
<head>
<title>]] .. title .. [[</title>
<style>
body { font-family: sans-serif; max-width: 800px; margin: 40px auto; }
nav { background: #333; padding: 10px; }
nav a { color: white; margin-right: 20px; text-decoration: none; }
</style>
</head>
<body>
<nav>]] .. nav .. [[</nav>
<main>]] .. content .. [[</main>
</body>
</html>]]
end

-- ساخت nav
local navLinks = {}
for _, page in ipairs(pages) do
  table.insert(navLinks, '<a href="' .. page.file:gsub("%.md", ".html") .. '">' .. page.title .. '</a>')
end
local nav = table.concat(navLinks, " ")

-- generate
for _, page in ipairs(pages) do
  local html = MD.convert(page.content)
  local fullPage = renderPage(page.title, html, nav)
  
  local outFile = page.file:gsub("%.md", ".html")
  local f = io.open("site/" .. outFile, "w")
  if f then
    f:write(fullPage)
    f:close()
    print("generated: " .. outFile)
  end
end

print("\nSite generated in site/")
print("DONE")
