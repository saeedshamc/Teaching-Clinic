-- پروژهٔ جلسه ۳ — Hello World Enhanced
print("=== برنامهٔ خوش‌آمد ===")
print("نام خود را وارد کنید:")
local name = io.read()
print("سن خود را وارد کنید:")
local age = tonumber(io.read())

print("\nسلام " .. name .. " عزیز!")
print("شما " .. age .. " ساله هستید.")

-- جدول رنگ‌ها
local colors = {"قرمز", "سبز", "آبی"}
print("\nرنگ‌های محبوب:")
for i, color in ipairs(colors) do
  print(i .. ". " .. color)
end

print("\nبه Lua خوش آمدید!")
