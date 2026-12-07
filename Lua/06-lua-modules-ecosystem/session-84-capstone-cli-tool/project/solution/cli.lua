-- cli.lua — CLI Framework
local CLI = {}
CLI.__index = CLI

function CLI.new(name, description)
  local self = setmetatable({
    name = name,
    description = description or "",
    commands = {},
    globalOptions = {},
    currentOptions = {},
  }, CLI)
  return self
end

-- === Option definition ===
function CLI:option(name, short, desc, type)
  type = type or "value"  -- "value", "flag"
  table.insert(self.globalOptions, {
    name=name, short=short, desc=desc, type=type
  })
  return self
end

function CLI:command(name, desc, fn)
  local cmd = {
    name=name,
    desc=desc,
    fn=fn,
    options={},
    parent=self,
  }
  cmd.option = function(_, optName, optShort, optDesc, optType)
    table.insert(cmd.options, {
      name=optName, short=optShort, desc=optDesc,
      type=optType or "value"
    })
    return cmd
  end
  self.commands[name] = cmd
  return cmd
end

-- === Parsing ===
local function parseArgs(argv, options)
  local opts = {}
  local args = {}
  local i = 1
  
  -- build lookup
  local lookup = {}
  for _, opt in ipairs(options) do
    lookup["--" .. opt.name] = opt
    if opt.short then lookup["-" .. opt.short] = opt end
  end
  
  while i <= #argv do
    local a = argv[i]
    local opt = lookup[a]
    if opt then
      if opt.type == "flag" then
        opts[opt.name] = true
      else
        opts[opt.name] = argv[i+1]
        i = i + 1
      end
    elseif a:sub(1,1) == "-" then
      -- unknown option — ignore or error
      i = i + 1
    else
      table.insert(args, a)
    end
    i = i + 1
  end
  return args, opts
end

-- === Help ===
function CLI:help()
  print(self.name .. " — " .. self.description)
  print("")
  print("Usage: " .. self.name .. " <command> [options]")
  print("")
  print("Global options:")
  for _, opt in ipairs(self.globalOptions) do
    local short = opt.short and ("-" .. opt.short .. ", ") or ""
    print(string.format("  %s--%-15s %s", short, opt.name, opt.desc))
  end
  print("")
  print("Commands:")
  for name, cmd in pairs(self.commands) do
    print(string.format("  %-15s %s", name, cmd.desc))
  end
end

function CLI:commandHelp(cmd)
  print(cmd.name .. " — " .. cmd.desc)
  print("")
  print("Options:")
  for _, opt in ipairs(cmd.options) do
    local short = opt.short and ("-" .. opt.short .. ", ") or ""
    print(string.format("  %s--%-15s %s", short, opt.name, opt.desc))
  end
end

-- === Run ===
function CLI:run(argv)
  argv = argv or arg
  if #argv == 0 then
    self:help()
    return
  end
  
  -- global options first
  local args, opts = parseArgs(argv, self.globalOptions)
  
  if opts.version then
    print(self.name .. " 1.0.0")
    return
  end
  
  if opts.help or #args == 0 then
    self:help()
    return
  end
  
  local cmdName = args[1]
  local cmd = self.commands[cmdName]
  
  if not cmd then
    print("Unknown command: " .. cmdName)
    print("Run '" .. self.name .. " --help' for usage")
    return
  end
  
  -- parse command-specific options (skip command name)
  local cmdArgs = {}
  for i = 2, #args do table.insert(cmdArgs, args[i]) end
  
  -- merge global + command options
  local allOptions = {}
  for _, o in ipairs(self.globalOptions) do table.insert(allOptions, o) end
  for _, o in ipairs(cmd.options) do table.insert(allOptions, o) end
  
  -- re-parse with all options
  local rawArgs = {}
  for i = 2, #argv do table.insert(rawArgs, argv[i]) end
  local cmdArgs2, cmdOpts = parseArgs(rawArgs, allOptions)
  
  -- merge opts
  for k, v in pairs(opts) do cmdOpts[k] = v end
  
  cmd.fn(cmdArgs2, cmdOpts)
end

return CLI
