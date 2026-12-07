-- جلسه ۷ — Stringها: مبانی

-- ساخت string
local s1 = "double quotes"
local s2 = 'single quotes'
local s3 = [[multiline
string]]
local s4 = "escaped \"quotes\""
local s5 = "newline\nhere"
local s6 = "tab\there"

print("s1:", s1)
print("s2:", s2)
print("s3:", s3)
print("s4:", s4)
print("s5:", s5)
print("s6:", s6)

-- طول و indexing
local s = "hello"
print("\n--- Length & Indexing ---")
print("#s:", #s)
for i = 1, #s do
  print(i, s:byte(i), string.char(s:byte(i)))
end

-- Concat
print("\n--- Concat ---")
print("a" .. "b" .. "c")
print("num: " .. 42)
print("bool: " .. tostring(true))

-- tostring/tonumber
print("\n--- Conversion ---")
print(tostring(42), tostring(3.14), tostring(true), tostring(nil))
print(tonumber("42"), tonumber("3.14"), tonumber("0x10"), tonumber("abc"))

-- String methods
print("\n--- Methods ---")
local str = "hello world"
print("upper:", str:upper())
print("lower:", str:lower())
print("len:", str:len())
print("sub(1,5):", str:sub(1, 5))
print("sub(7):", str:sub(7))
print("find('world'):", str:find("world"))
print("gsub('o','0'):", str:gsub("o", "0"))

-- String formatting
print("\n--- Format ---")
print(string.format("%s is %d years old", "Saeed", 25))
print(string.format("%.2f", 3.14159))
print(string.format("%5.2f", 3.14159))
print(string.format("%x", 255))
