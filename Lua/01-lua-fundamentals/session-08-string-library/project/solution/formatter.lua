-- پروژهٔ جلسه ۸ — String Formatter
print("=== String Formatter ===")

-- نام و سن
local name = "Saeed"
local age = 25
print(string.format("Name: %-10s Age: %3d", name, age))

-- اعداد با فرمت‌های مختلف
local numbers = {3.14159, 42, 255, 0.001}
for _, n in ipairs(numbers) do
  print(string.format("%10.3f | %8.2f | %x", n, n, n))
end

-- uppercase
local text = "hello lua world"
print("Original:", text)
print("Upper:", text:upper())
print("Title:", text:gsub("(%w+)", function(w)
  return w:sub(1,1):upper() .. w:sub(2):lower()
end))

-- طول
print("Length:", #text, string.len(text))
