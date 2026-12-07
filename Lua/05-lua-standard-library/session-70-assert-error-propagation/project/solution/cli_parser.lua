-- cli_parser.lua — Robust CLI Parser
local Parser = {}
Parser.__index = Parser

function Parser.new(progName)
  return setmetatable({
    progName = progName or "app",
    options = {},
    args = {},
    _defined = {},
  }, Parser)
end

function Parser:option(name, desc, hasValue)
  assert(type(name) == "string", "option name must be string")
  self._defined[name] = {desc=desc, hasValue=hasValue or false}
  return self
end

function Parser:parse(argv)
  local i = 1
  while i <= #argv do
    local arg = argv[i]
    if arg:sub(1, 2) == "--" then
      local name = arg:sub(3)
      local opt = self._defined[name]
      assert(opt, "unknown option: --" .. name)
      if opt.hasValue then
        assert(i + 1 <= #argv, "option --" .. name .. " requires a value")
        self.options[name] = argv[i + 1]
        i = i + 2
      else
        self.options[name] = true
        i = i + 1
      end
    else
      table.insert(self.args, arg)
      i = i + 1
    end
  end
  return self
end

function Parser:get(name, default)
  return self.options[name] or default
end

function Parser:has(name)
  return self.options[name] ~= nil
end

function Parser:help()
  print("Usage: " .. self.progName .. " [options] [args]")
  print("\nOptions:")
  for name, opt in pairs(self._defined) do
    local val = opt.hasValue and " <value>" or ""
    print("  --" .. name .. val .. "  " .. (opt.desc or ""))
  end
end

return Parser
