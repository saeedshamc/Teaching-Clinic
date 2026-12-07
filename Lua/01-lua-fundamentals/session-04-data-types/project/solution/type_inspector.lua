-- پروژهٔ جلسه ۴ — Type Inspector
local values = {
  nil_value = nil,
  bool_true = true,
  bool_false = false,
  int_num = 42,
  float_num = 3.14,
  string_val = "hello",
  table_val = {1, 2, 3},
  func_val = function() end,
}

print("=== Type Inspector ===")
for name, value in pairs(values) do
  local t = type(value)
  if t == "number" then
    print(string.format("%-15s: %s (%s)", name, tostring(value), math.type(value)))
  elseif t == "string" then
    print(string.format("%-15s: %q (len=%d)", name, value, #value))
  elseif t == "table" then
    print(string.format("%-15s: table (len=%d)", name, #value))
  else
    print(string.format("%-15s: %s", name, t))
  end
end
