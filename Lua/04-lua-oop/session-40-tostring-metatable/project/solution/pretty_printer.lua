local function pprint(t, indent)
  indent = indent or 0
  local pad = string.rep("  ", indent)
  if type(t) ~= "table" then
    print(pad .. tostring(t))
    return
  end
  print(pad .. "{")
  for k, v in pairs(t) do
    if type(v) == "table" then
      io.write(pad .. "  " .. tostring(k) .. " = ")
      pprint(v, indent + 1)
    else
      print(pad .. "  " .. tostring(k) .. " = " .. tostring(v))
    end
  end
  print(pad .. "}")
end

local data = {
  name = "app",
  config = {debug = true, port = 8080},
  users = {
    {name = "Ali", age = 30},
    {name = "Reza", age = 25},
  }
}

pprint(data)
print("DONE")
