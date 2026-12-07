-- analyzer.lua — Lua bytecode analyzer via `luac -l -l` listing
local Analyzer = {}
Analyzer.__index = Analyzer

function Analyzer.new(sourceOrFile)
  return setmetatable({
    source = sourceOrFile,
    isFile = sourceOrFile:match("%.lua$") ~= nil,
  }, Analyzer)
end

-- کامپایل و گرفتن listing از luac
function Analyzer:compile()
  local luac = os.getenv("LUA_LUAC") or "luac"
  local tmpdir = (os.getenv("TEMP") or os.getenv("TMP") or "."):gsub("\\", "/")
  local id = tostring(math.random(100000, 999999))
  local tmpL = tmpdir .. "/luax_" .. id .. ".lua"
  local tmpC = tmpdir .. "/luax_" .. id .. ".luac"

  -- نوشتن source در فایل موقت
  local data
  if self.isFile then
    local fin = assert(io.open(self.source, "rb"))
    data = fin:read("*a")
    fin:close()
  else
    data = self.source
  end
  local fout = assert(io.open(tmpL, "wb"))
  fout:write(data)
  fout:close()

  -- کامپایل
  local cmd1 = string.format('%s -o "%s" "%s" 2>&1', luac, tmpC, tmpL)
  local ok1 = os.execute(cmd1)
  if ok1 ~= 0 and ok1 ~= true then
    os.remove(tmpL)
    return {error = "luac compile failed"}
  end

  -- listing با جزئیات کامل
  local cmd2 = string.format('%s -l -l "%s" 2>&1', luac, tmpC)
  local pipe = io.popen(cmd2, "r")
  local listing = pipe:read("*a")
  pipe:close()

  os.remove(tmpL)
  os.remove(tmpC)

  return self:parseListing(listing)
end

-- پارس خروجی luac -l -l
-- نمونه: main <file.lua:0,0> (9 instructions at 0x...)
--        0+ params, 5 slots, 1 upvalue, 3 locals, 1 constant, 1 function
--        \t1\t[1]\tVARARGPREP\t0
--        constants (1) for 0x...:
--        \t0\tS\t"hi"
function Analyzer:parseListing(listing)
  local info = {
    functions = {},
    constants = {},
    totalInstructions = 0,
  }

  local currentFunc = nil
  local section = nil  -- "constants" | "locals" | "upvalues" | nil

  for line in listing:gmatch("[^\n]+") do
    -- function header
    local fname, ninst = line:match("^(.-)%s*<[^>]*:%d+,%d+>%s*%((%d+) instructions")
    if fname then
      currentFunc = {
        name = fname:gsub("%s+$", ""),
        numInstructions = tonumber(ninst) or 0,
        params = 0,
        vararg = false,
        slots = 0,
        upvalues = 0,
        locals = 0,
        numConstants = 0,
        instructions = {},
        constants = {},
      }
      table.insert(info.functions, currentFunc)
      section = nil
    else
      -- summary line: "0+ params, 5 slots, 1 upvalue, 3 locals, 1 constant, 1 function"
      if currentFunc and line:match("params,") then
        currentFunc.params = tonumber(line:match("(%d+)%+? params")) or 0
        currentFunc.vararg = line:match("%+") ~= nil
        currentFunc.slots = tonumber(line:match(",%s*(%d+)%s*slots")) or 0
        currentFunc.upvalues = tonumber(line:match(",%s*(%d+)%s*upvalues?") or "0") or 0
        currentFunc.locals = tonumber(line:match(",%s*(%d+)%s*locals?,") or line:match(",%s*(%d+)%s*locals?$")) or 0
        currentFunc.numConstants = tonumber(line:match(",%s*(%d+)%s*constants?,") or "0") or 0
      end

      -- section headers
      local secName, secCount = line:match("^(%a+) %((%d+)%) for")
      if secName == "constants" or secName == "locals" or secName == "upvalues" then
        section = secName
      elseif line:match("^%s*$") then
        section = nil
      end

      -- instruction lines: \t1\t[1]\tOPCODE\t...
      local op = line:match("^%s*%d+%s*%[%d+%]%s*([A-Z][A-Z0-9_]*)")
      if op and currentFunc then
        table.insert(currentFunc.instructions, line)
        info.totalInstructions = info.totalInstructions + 1
      end

      -- constant entries: \t0\tS\t"hi"
      if section == "constants" and currentFunc then
        local idx, typ, val = line:match("^%s*(%d+)%s*([A-Za-z])%s*(.*)$")
        if idx and typ then
          table.insert(currentFunc.constants, {index=tonumber(idx), type=typ, value=val})
          table.insert(info.constants, {index=tonumber(idx), type=typ, value=val, func=currentFunc.name})
        end
      end
    end
  end

  return info
end

function Analyzer:analyze()
  return self:compile()
end

-- گزارش خلاصه
function Analyzer:report(info)
  if info.error then return info.error end

  local lines = {}
  table.insert(lines, "=== Bytecode Analysis ===")
  table.insert(lines, "Functions: " .. #info.functions)
  table.insert(lines, "Total instructions: " .. info.totalInstructions)
  table.insert(lines, "Constants: " .. #info.constants)

  for _, f in ipairs(info.functions) do
    table.insert(lines, string.format(
      "\n  %s: %d params%s, %d slots, %d instrs, %d constants",
      f.name, f.params, f.vararg and "+" or "", f.slots,
      f.numInstructions, f.numConstants))
  end

  return table.concat(lines, "\n")
end

return Analyzer
