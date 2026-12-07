-- پروژهٔ جلسه ۱۰۴ — Complete Bytecode Analyzer Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Analyzer = require("analyzer")

print("=== Complete Bytecode Analyzer ===")

-- نمونه کدها
local samples = {
  {name="simple", code="return 42"},
  {name="function", code="local function add(a,b) return a+b end return add(1,2)"},
  {name="loop", code="local s=0 for i=1,10 do s=s+i end return s"},
  {name="closure", code="local x=10 return function() return x end"},
  {name="oop", code="local t={} function t.new() return setmetatable({},{__index=t}) end function t:greet() return 'hi' end return t.new():greet()"},
  {name="strings", code="local a='hello' local b='world' return a..b"},
}

for _, sample in ipairs(samples) do
  print("\n--- " .. sample.name .. " ---")
  local analyzer = Analyzer.new(sample.code)
  local info = analyzer:analyze()
  print(analyzer:report(info))
  
  -- opcode frequency
  local freq = {}
  for _, f in ipairs(info.functions or {}) do
    for _, inst in ipairs(f.instructions) do
      local op = inst:match("%[%d+%]%s*([A-Z][A-Z0-9_]*)")
      if op then freq[op] = (freq[op] or 0) + 1 end
    end
  end
  local ops = {}
  for op, n in pairs(freq) do table.insert(ops, {op=op, n=n}) end
  table.sort(ops, function(a,b) return a.n > b.n end)
  io.write("  Top opcodes: ")
  for i = 1, math.min(5, #ops) do
    io.write(ops[i].op .. "x" .. ops[i].n .. " ")
  end
  print()
end

print("\nDONE")
