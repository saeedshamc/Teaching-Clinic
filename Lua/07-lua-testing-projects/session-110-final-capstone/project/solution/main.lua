-- پروژهٔ جلسهٔ پایانی — Complete Snippet Manager Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

local SnippetManager = require("snippets")

print("=== Complete Snippet Manager ===")

local manager = SnippetManager.new({dataFile="snippets_final.json"})
manager:load()

-- add snippets
manager:add({title="Git Commit", code="git commit -m \"message\"", language="bash", tags={"git", "version-control"}})
manager:add({title="Docker Run", code="docker run -it ubuntu bash", language="bash", tags={"docker", "container"}})
manager:add({title="SQL Join", code="SELECT * FROM users u JOIN orders o ON u.id = o.user_id;", language="sql", tags={"database", "join"}})

-- search
print("\n--- Search Results ---")
local results = manager:search({language="bash"})
for _, s in ipairs(results) do
  print("  " .. s:toString())
end

-- stats
print("\n--- Statistics ---")
local stats = manager:stats()
print("  Total: " .. stats.total)
for lang, count in pairs(stats.byLanguage) do
  print("  " .. lang .. ": " .. count)
end

-- export
print("\n--- Export (Markdown) ---")
local md = manager:export("markdown")
print(md:sub(1, 200) .. "...")

print("\n=== Final Capstone Complete ===")
print("SESSION-FINAL-OK")
