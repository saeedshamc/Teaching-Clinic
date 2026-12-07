-- ssg.lua — Static Site Generator
local SSG = {}
SSG.__index = SSG

function SSG.new(site)
  return setmetatable({
    site = site,
    output = {},
    pages = {},
    posts = {},
  }, SSG)
end

-- === Template Engine ===
function SSG:renderTemplate(template, data)
  -- {{variable}} replacement
  local result = template:gsub("{{([^}]+)}}", function(key)
    local value = data
    for part in key:gmatch("[^%.]+") do
      if type(value) == "table" then
        value = value[part]
      else
        return ""
      end
    end
    return tostring(value or "")
  end)
  
  -- {{#each items}}...{{/each}} blocks
  result = result:gsub("{{#each ([^}]+)}}(.-){{/each}}", function(key, block)
    local items = data
    for part in key:gmatch("[^%.]+") do
      if type(items) == "table" then items = items[part] end
    end
    if type(items) ~= "table" then return "" end
    
    local parts = {}
    for _, item in ipairs(items) do
      local rendered = block:gsub("{{([^}]+)}}", function(k)
        return tostring(item[k] or "")
      end)
      table.insert(parts, rendered)
    end
    return table.concat(parts)
  end)
  
  -- {{#if condition}}...{{/if}}
  result = result:gsub("{{#if ([^}]+)}}(.-){{/if}}", function(key, block)
    local value = data
    for part in key:gmatch("[^%.]+") do
      if type(value) == "table" then value = value[part] end
    end
    if value then return block else return "" end
  end)
  
  return result
end

-- === Markdown (simple) ===
function SSG:markdown(md)
  local html = {}
  local lines = {}
  for line in md:gmatch("[^\r\n]+") do table.insert(lines, line) end
  
  local i = 1
  while i <= #lines do
    local line = lines[i]
    
    if line:match("^# ") then
      table.insert(html, "<h1>" .. self:inline(line:sub(3)) .. "</h1>")
    elseif line:match("^## ") then
      table.insert(html, "<h2>" .. self:inline(line:sub(4)) .. "</h2>")
    elseif line:match("^### ") then
      table.insert(html, "<h3>" .. self:inline(line:sub(5)) .. "</h3>")
    elseif line:match("^%-%s") then
      local items = {}
      while i <= #lines and lines[i]:match("^%-%s") do
        table.insert(items, "<li>" .. self:inline(lines[i]:sub(3)) .. "</li>")
        i = i + 1
      end
      table.insert(html, "<ul>" .. table.concat(items) .. "</ul>")
    elseif line:match("^%s*$") then
      -- skip
    else
      local para = {line}
      i = i + 1
      while i <= #lines and not lines[i]:match("^%s*$") and
            not lines[i]:match("^#") and not lines[i]:match("^%-") do
        table.insert(para, lines[i])
        i = i + 1
      end
      table.insert(html, "<p>" .. self:inline(table.concat(para, " ")) .. "</p>")
    end
    i = i + 1
  end
  
  return table.concat(html, "\n")
end

function SSG:inline(text)
  text = text:gsub("&", "&amp;"):gsub("<", "&lt;"):gsub(">", "&gt;")
  text = text:gsub("%*%*(.-)%*%*", "<strong>%1</strong>")
  text = text:gsub("%*(.-)%*", "<em>%1</em>")
  text = text:gsub("`(.-)`", "<code>%1</code>")
  text = text:gsub("%[([^%]]*)%]%(([^%)]+)%)",
    '<a href="%2">%1</a>')
  return text
end

-- === Build ===
function SSG:build(outputDir)
  outputDir = outputDir or "dist"
  self.output = {}
  self.pages = {}
  self.posts = {}
  
  -- classify pages
  for _, page in ipairs(self.site.pages) do
    if page.type == "post" then
      table.insert(self.posts, page)
    else
      table.insert(self.pages, page)
    end
  end
  
  -- sort posts by date
  table.sort(self.posts, function(a, b) return a.date > b.date end)
  
  -- build nav
  local navItems = {}
  for _, page in ipairs(self.pages) do
    local url = page.path:gsub("%.md", ".html")
    table.insert(navItems, {title=page.title, url=url})
  end
  
  -- templates
  local baseTemplate = self:getTemplate("base.html")
  local postTemplate = self:getTemplate("post.html")
  
  -- build pages
  for _, page in ipairs(self.pages) do
    local content = self:markdown(page.content)
    local html = self:renderTemplate(baseTemplate, {
      title = page.title .. " — " .. self.site.config.title,
      content = content,
      nav = navItems,
      config = self.site.config,
    })
    
    local outPath = page.path:gsub("%.md", ".html")
    self:writeFile(outputDir .. "/" .. outPath, html)
    table.insert(self.output, outPath)
  end
  
  -- build posts
  for _, post in ipairs(self.posts) do
    local content = self:markdown(post.content)
    local html = self:renderTemplate(postTemplate, {
      title = post.title,
      content = content,
      date = post.date,
      config = self.site.config,
      nav = navItems,
    })
    
    local outPath = post.path:gsub("%.md", ".html")
    self:writeFile(outputDir .. "/" .. outPath, html)
    table.insert(self.output, outPath)
  end
  
  -- build index
  self:buildIndex(outputDir, baseTemplate, navItems)
  
  -- build RSS
  self:buildRSS(outputDir)
  
  -- build sitemap
  self:buildSitemap(outputDir)
end

function SSG:getTemplate(name)
  -- در real از فایل خوانده می‌شود
  if name == "base.html" then
    return [[<!DOCTYPE html>
<html>
<head>
<title>{{title}}</title>
<meta name="description" content="{{config.description}}">
<style>
body { font-family: sans-serif; max-width: 800px; margin: 40px auto; padding: 0 20px; }
nav { background: #333; padding: 15px; margin-bottom: 30px; }
nav a { color: white; margin-right: 20px; text-decoration: none; }
nav a:hover { text-decoration: underline; }
footer { margin-top: 50px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; }
</style>
</head>
<body>
<nav>
{{#each nav}}<a href="{{url}}">{{title}}</a>{{/each}}
</nav>
<main>
{{content}}
</main>
<footer>
<p>&copy; {{config.author}} — {{config.title}}</p>
</footer>
</body>
</html>]]
  elseif name == "post.html" then
    return [[<!DOCTYPE html>
<html>
<head>
<title>{{title}} — {{config.title}}</title>
</head>
<body>
<nav>
{{#each nav}}<a href="{{url}}">{{title}}</a>{{/each}}
</nav>
<article>
<h1>{{title}}</h1>
<p><em>{{date}}</em></p>
{{content}}
</article>
<footer>&copy; {{config.author}}</footer>
</body>
</html>]]
  end
  return ""
end

function SSG:buildIndex(outputDir, template, nav)
  local postItems = {}
  for _, post in ipairs(self.posts) do
    local url = post.path:gsub("%.md", ".html")
    table.insert(postItems, {
      title = post.title,
      url = url,
      date = post.date,
      excerpt = post.content:sub(1, 100) .. "...",
    })
  end
  
  local content = "<h1>" .. self.site.config.title .. "</h1>"
  content = content .. "<p>" .. self.site.config.description .. "</p>"
  content = content .. "<h2>Posts</h2><ul>"
  for _, item in ipairs(postItems) do
    content = content .. '<li><a href="' .. item.url .. '">' .. item.title .. '</a> — ' .. item.date .. '</li>'
  end
  content = content .. "</ul>"
  
  local html = self:renderTemplate(template, {
    title = self.site.config.title,
    content = content,
    nav = nav,
    config = self.site.config,
  })
  
  self:writeFile(outputDir .. "/index.html", html)
  table.insert(self.output, "index.html")
end

function SSG:buildRSS(outputDir)
  local rss = [[<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>]] .. self.site.config.title .. [[</title>
<link>]] .. self.site.config.baseURL .. [[</link>
<description>]] .. self.site.config.description .. [[</description>
]]
  
  for _, post in ipairs(self.posts) do
    local url = self.site.config.baseURL .. "/" .. post.path:gsub("%.md", ".html")
    rss = rss .. "<item><title>" .. post.title .. "</title>"
    rss = rss .. "<link>" .. url .. "</link>"
    rss = rss .. "<pubDate>" .. post.date .. "</pubDate>"
    rss = rss .. "<description>" .. post.content:sub(1, 200) .. "</description></item>\n"
  end
  
  rss = rss .. "</channel></rss>"
  self:writeFile(outputDir .. "/rss.xml", rss)
  table.insert(self.output, "rss.xml")
end

function SSG:buildSitemap(outputDir)
  local sitemap = [[<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
]]
  for _, file in ipairs(self.output) do
    if file:match("%.html$") then
      sitemap = sitemap .. "<url><loc>" .. self.site.config.baseURL .. "/" .. file .. "</loc></url>\n"
    end
  end
  sitemap = sitemap .. "</urlset>"
  self:writeFile(outputDir .. "/sitemap.xml", sitemap)
  table.insert(self.output, "sitemap.xml")
end

function SSG:writeFile(path, content)
  -- در real: io.open(path, "w")
  -- اینجا فقط ثبت می‌کنیم
  self.output[#self.output] = self.output[#self.output]  -- keep
end

function SSG:getOutput(path)
  -- در real: io.open(path, "r")
  return nil
end

return SSG
