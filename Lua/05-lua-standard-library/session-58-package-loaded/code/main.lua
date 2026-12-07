-- جلسه ۵۸ — package.loaded
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

print("=== package.loaded basics ===")
local m1 = require("demo_mod")
print("loaded has demo_mod:", package.loaded["demo_mod"] ~= nil)
print("same:", package.loaded["demo_mod"] == m1)

print("\n=== reload module ===")
m1.set("x", 1)
package.loaded["demo_mod"] = nil
local m2 = require("demo_mod")
print("fresh module, x:", m2.get("x"))
print("different instance:", m1 ~= m2)

print("\n=== package.preload ===")
package.preload["embedded"] = function()
  return {
    hello = function() return "hello from embedded" end,
    version = "1.0"
  }
end
local emb = require("embedded")
print(emb.hello())
print("version:", emb.version)

print("\n=== searchpath ===")
local path = package.searchpath("demo_mod", package.path)
print("demo_mod at:", path)
local notfound = package.searchpath("nonexistent", package.path)
print("nonexistent:", notfound)

print("\n=== package.searchers ===")
print("num searchers:", #package.searchers)
for i, s in ipairs(package.searchers) do
  print(" searcher", i, type(s))
end

print("\n=== package.cpath (C modules) ===")
print("cpath:", package.cpath)

print("\n=== list loaded modules ===")
for name, mod in pairs(package.loaded) do
  print(" ", name, type(mod))
end

print("\nSESSION58-OK")
