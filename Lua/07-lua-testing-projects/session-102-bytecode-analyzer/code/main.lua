-- جلسه ۱۰۴ — Bytecode Analyzer Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

print("=== Bytecode Analyzer Demo ===")

local Analyzer = require("analyzer")

--LUAC path (fallback به PATH)
local luac_path = os.getenv("LUA_LUAC")
if not luac_path then
  -- سعی کن luac را در PATH پیدا کنی
  luac_path = "luac"
end

-- نمونه کدها
local samples = {
  {name="simple", code="return 42"},
  {name="function", code="local function add(a,b) return a+b end return add(1,2)"},
  {name="loop", code="local s=0 for i=1,10 do s=s+i end return s"},
  {name="closure", code="local x=10 return function() return x end"},
  {name="oop", code="local t={} function t.new() return setmetatable({},{__index=t}) end function t:greet() return 'hi' end return t.new():greet()"},
}

for _, sample in ipairs(samples) do
  print("\n--- " .. sample.name .. " ---")
  local analyzer = Analyzer.new(sample.code)
  local info = analyzer:analyze()
  print(analyzer:report(info))
  
  -- نمایش چند instruction اول
  if info.functions and info.functions[1] then
    local f = info.functions[1]
    print("  Sample instructions:")
    for i = 1, math.min(5, #f.instructions) do
      print("    " .. f.instructions[i]:sub(1, 60))
    end
  end
end

print("\nSESSION104-OK")
