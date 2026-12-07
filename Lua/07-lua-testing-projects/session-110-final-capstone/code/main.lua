-- جلسهٔ پایانی — Final Capstone Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

print("=== Snippet Manager - Final Capstone ===")
print("=" .. string.rep("=", 50))

local SnippetManager = require("snippets")

-- ساخت manager
local manager = SnippetManager.new({
  dataFile = "snippets_data.json",
})

-- === Commands Demo ===

print("\n1. ADD SNIPPETS")
manager:add({
  title = "Lua Hello World",
  code = "print('Hello, World!')",
  language = "lua",
  tags = {"basic", "hello"},
})

manager:add({
  title = "Python List Comprehension",
  code = "squares = [x**2 for x in range(10)]",
  language = "python",
  tags = {"python", "list", "comprehension"},
})

manager:add({
  title = "SQL Select",
  code = "SELECT * FROM users WHERE age > 18;",
  language = "sql",
  tags = {"database", "query"},
})

manager:add({
  title = "JavaScript Arrow Function",
  code = "const add = (a, b) => a + b;",
  language = "javascript",
  tags = {"js", "function"},
})

print("\n2. LIST ALL SNIPPETS")
local all = manager:list()
for _, s in ipairs(all) do
  print(string.format("  [%d] %s (%s) - tags: %s", 
    s.id, s.title, s.language, table.concat(s.tags, ", ")))
end

print("\n3. SEARCH BY TAG")
local luaSnippets = manager:search({tag = "lua"})
for _, s in ipairs(luaSnippets) do
  print("  Found: " .. s.title)
end

print("\n3. SEARCH BY LANGUAGE")
local pythonSnippets = manager:search({language = "python"})
for _, s in ipairs(pythonSnippets) do
  print("  Found: " .. s.title)
end

print("\n3. SEARCH BY TEXT")
local queryResults = manager:search({query = "SELECT"})
for _, s in ipairs(queryResults) do
  print("  Found: " .. s.title)
end

print("\n4. GET SNIPPET")
local snippet = manager:get(1)
if snippet then
  print("  Title: " .. snippet.title)
  print("  Code: " .. snippet.code)
  print("  Language: " .. snippet.language)
end

print("\n5. UPDATE SNIPPET")
manager:update(1, {title = "Lua Hello World (Updated)"})
local updated = manager:get(1)
print("  Updated title: " .. updated.title)

print("\n6. DELETE SNIPPET")
manager:delete(4)
print("  Total snippets after delete: " .. #manager:list())

print("\n7. STATISTICS")
local stats = manager:stats()
print("  Total snippets: " .. stats.total)
print("  By language:")
for lang, count in pairs(stats.byLanguage) do
  print("    " .. lang .. ": " .. count)
end

print("\n8. EXPORT")
local exported = manager:export("json")
print("  Exported to JSON (first 100 chars):")
print("  " .. exported:sub(1, 100) .. "...")

print("\n=== Final Capstone Complete ===")
print("SESSION-FINAL-OK")
