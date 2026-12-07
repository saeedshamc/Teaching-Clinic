-- پروژهٔ جلسه ۹۹ — Complete SSG Demo
local SSG = require("ssg")

print("=== Complete SSG Demo ===")

local site = {
  config = {
    title = "Tech Blog",
    description = "Technology articles",
    author = "Tech Writer",
    baseURL = "https://techblog.example.com",
  },
  pages = {
    {path="index.md", title="Home", date="2024-01-01", type="page",
     content="# Welcome\n\nLatest posts below."},
    {path="about.md", title="About", date="2024-01-05", type="page",
     content="# About\n\nAbout this blog."},
    {path="posts/lua-guide.md", title="Lua Guide", date="2024-01-20", type="post",
     content="# Lua Guide\n\nLearn **Lua** programming.", tags={"lua", "tutorial"}},
    {path="posts/game-dev.md", title="Game Dev", date="2024-01-22", type="post",
     content="# Game Dev\n\nBuilding games with Lua.", tags={"game", "lua"}},
    {path="posts/web.md", title="Web Dev", date="2024-01-25", type="post",
     content="# Web Dev\n\nWeb development tips.", tags={"web"}},
  },
}

local gen = SSG.new(site)
gen:build("dist")

print("Generated " .. #gen.output .. " files:")
for _, f in ipairs(gen.output) do print("  " .. f) end

print("\nDONE")
