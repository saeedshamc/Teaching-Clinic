-- جلسه ۹۹ — Static Site Generator
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local SSG = require("ssg")

print("=== Static Site Generator ===")

-- ساخت ساختار سایت در حافظه
local site = {
  config = {
    title = "My Lua Blog",
    description = "A blog about Lua programming",
    author = "Admin",
    baseURL = "https://example.com",
  },
  pages = {
    {path="index.md", title="Home", date="2024-01-15", type="page",
     content="# Welcome\n\nThis is my **Lua blog**.\n\n## Posts\n\n- [Post 1](posts/post1.md)\n- [Post 2](posts/post2.md)"},
    {path="about.md", title="About", date="2024-01-10", type="page",
     content="# About\n\nI'm a Lua developer."},
    {path="posts/post1.md", title="First Post", date="2024-01-20", type="post",
     content="# First Post\n\nThis is my first post about **Lua**."},
    {path="posts/post2.md", title="Second Post", date="2024-01-25", type="post",
     content="# Second Post\n\nMore Lua content here."},
  },
}

local generator = SSG.new(site)

print("\nBuilding site...")
generator:build("dist")

print("\nGenerated files:")
for _, file in ipairs(generator.output) do
  print("  " .. file)
end

print("\nindex.html preview:")
local indexHtml = generator:getOutput("index.html")
if indexHtml then
  print(indexHtml:sub(1, 500) .. "...")
end

print("\nSESSION99-OK")
