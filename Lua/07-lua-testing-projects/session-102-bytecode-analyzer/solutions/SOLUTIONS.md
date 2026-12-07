# پاسخ تمرین‌های جلسه ۱۰۴

## آسان
```lua
local code = "return 1 + 2"
local func = load(code)
local bc = string.dump(func)
local info = Analyzer.new(bc):analyze()
```

### ۲. Instruction decoder
```lua
local OPCODES = {
  [0] = "MOVE", [1] = "LOADK", [2] = "LOADKX",
  [3] = "LOADFALSE", [4] = "LFALSESKIP",
  [5] = "LOADTRUE", [6] = "LOADNIL",
  [7] = "GETUPVAL", [8] = "SETUPVAL",
  [9] = "GETTABUP", [10] = "GETTABLE",
  -- ... complete list from lopcodes.h
}
```

## سخت
```lua
-- bytecode diff: compare two compiled functions
function BytecodeDiff(a, b)
  local diff = {}
  for i = 1, math.max(#a.code, #b.code) do
    if a.code[i] ~= b.code[i] then
      table.insert(diff, i)
    end
  end
  return diff
end
```
