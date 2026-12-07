-- جلسه ۸۶ — Capstone: CLI Tool
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local CLI = require("cli")

local cli = CLI.new("myapp", "A sample CLI application")

-- === Global options ===
cli:option("config", "c", "config file path")
cli:option("verbose", "v", "verbose output", "flag")
cli:option("version", "V", "show version", "flag")

-- === Commands ===
cli:command("serve", "Start the server", function(args, opts)
  print("Starting server...")
  print("  host: " .. (opts.host or "localhost"))
  print("  port: " .. tostring(opts.port or 8080))
  if opts.verbose then print("  verbose: on") end
end)
  :option("host", "h", "host to bind", "localhost")
  :option("port", "p", "port number", "8080")

cli:command("user", "User management", function(args, opts)
  local subcmd = args[1]
  if subcmd == "add" then
    print("Adding user: " .. (args[2] or "unknown"))
  elseif subcmd == "list" then
    print("Users:")
    print("  1. Ali (admin)")
    print("  2. Sara (user)")
    print("  3. Reza (user)")
  elseif subcmd == "remove" then
    print("Removing user: " .. (args[2] or "unknown"))
  else
    print("Usage: user <add|list|remove> [args]")
  end
end)

cli:command("config", "Configuration management", function(args, opts)
  print("Config commands:")
  print("  show — display current config")
  print("  set <key> <value> — set config value")
  print("  reset — reset to defaults")
end)

cli:command("version", "Show version", function()
  print("myapp 1.0.0")
end)

-- === Run ===
cli:run(arg)
print("\nSESSION86-OK")
