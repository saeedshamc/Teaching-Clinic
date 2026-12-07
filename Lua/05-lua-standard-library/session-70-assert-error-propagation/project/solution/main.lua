-- پروژهٔ جلسه ۷۰ — تست CLI parser
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Parser = require("cli_parser")

local function main()
  local parser = Parser.new("myapp")
  parser:option("help", "show help", false)
       :option("verbose", "verbose output", false)
       :option("output", "output file", true)
       :option("port", "server port", true)

  -- شبیه‌سازی argv
  local argv = {"--verbose", "--output", "result.txt", "--port", "8080", "input.txt"}

  local ok, err = pcall(function()
    parser:parse(argv)
  end)

  if not ok then
    print("Error:", err)
    parser:help()
    os.exit(1)
  end

  if parser:has("help") then
    parser:help()
    return
  end

  print("verbose:", parser:has("verbose"))
  print("output:", parser:get("output"))
  print("port:", parser:get("port"))
  print("args:", table.concat(parser.args, ", "))
end

main()
print("DONE")
