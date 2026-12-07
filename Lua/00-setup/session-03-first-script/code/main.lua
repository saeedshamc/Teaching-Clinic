-- جلسه ۳ — اولین اسکریپت و syntax
-- این کامنت تک‌خطی است

--[[
این کامنت چندخطی است
می‌تواند چند خط باشد
]]

-- کد واقعی
print("Hello, World!")
print("نسخهٔ Lua: " .. _VERSION)

-- متغیرها
local name = "Saeed"
local age = 25
local isStudent = true

-- چاپ با concat
print("نام: " .. name .. "، سن: " .. age)

-- چند return در یک print
print("نتیجه:", 2 + 3, "و", "سلام")

-- جداول (table)
local colors = {"red", "green", "blue"}
print("اولین رنگ: " .. colors[1])  -- Lua از 1 شروع می‌شود!
print("تعداد رنگ‌ها: " .. #colors)

-- خطاهای نمونه (کامنت شده تا اجرا نشوند):
-- print("hello"  -- syntax error: missing )
-- print(undefined_var.x)  -- runtime error: index nil
-- print(1 + nil)  -- runtime error: arithmetic on nil
