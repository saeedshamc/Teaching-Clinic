-- script.lua — اجرا شده توسط C
print("=== Lua script running inside C ===")

-- استفاده از C functions
print("c_add(2, 3) =", c_add(2, 3))
print("c_greet('World') =", c_greet("World"))

local config = c_get_config()
print("config.host =", config.host)
print("config.port =", config.port)

-- تعریف تابع Lua برای فراخوانی از C
function lua_add(a, b)
  return a + b
end

-- جدول Lua
local settings = {theme="dark", volume=80}
print("settings.theme =", settings.theme)

-- خطا handling
local ok, err = pcall(function()
  error("test error")
end)
print("pcall result:", ok, err)
