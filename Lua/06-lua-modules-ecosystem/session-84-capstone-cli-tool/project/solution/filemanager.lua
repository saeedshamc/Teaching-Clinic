-- filemanager.lua — File Manager CLI
local CLI = require("cli")

local fm = CLI.new("fm", "File Manager")

fm:option("json", "j", "JSON output", "flag")
fm:option("recursive", "r", "recursive", "flag")
fm:option("force", "f", "force", "flag")

fm:command("ls", "List directory", function(args, opts)
  local path = args[1] or "."
  local items = {}
  -- در real: lfs یا io.popen
  -- شبیه‌سازی
  local fakeItems = {"file1.txt", "file2.lua", "dir1/", "dir2/"}
  if opts.json then
    print('{"path":"' .. path .. '","items":[')
    for i, item in ipairs(fakeItems) do
      io.write('  {"name":"' .. item .. '"}' .. (i < #fakeItems and "," or ""))
    end
    print('\n]}')
  else
    print("Contents of " .. path .. ":")
    for _, item in ipairs(fakeItems) do
      print("  " .. item)
    end
  end
end)

fm:command("mkdir", "Create directory", function(args, opts)
  local path = args[1]
  if not path then print("Error: path required") return end
  -- os.execute("mkdir " .. path) — در real
  print("Created directory: " .. path)
end)

fm:command("rm", "Remove file/dir", function(args, opts)
  local path = args[1]
  if not path then print("Error: path required") return end
  if not opts.force then
    print("Use --force to confirm deletion")
    return
  end
  print("Removed: " .. path)
end)

fm:command("cd", "Change directory", function(args, opts)
  local path = args[1] or "~"
  print("Changed to: " .. path)
end)

fm:command("pwd", "Print working directory", function()
  print("/home/user")
end)

return fm
