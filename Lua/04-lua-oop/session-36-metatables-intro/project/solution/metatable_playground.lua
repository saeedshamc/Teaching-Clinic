local function demo(name, mt, t)
  print("=== " .. name .. " ===")
  local obj = setmetatable(t or {}, mt)
  for k, v in pairs(obj) do print(k, v) end
  print("metatable:", getmetatable(obj))
end

demo("basic", {})
demo("with index", {__index = {default = "yes"}}, {a = 1})
demo("protected", {__metatable = "secret"}, {x = 2})
print("DONE")
