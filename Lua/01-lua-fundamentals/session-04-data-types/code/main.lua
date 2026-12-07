-- جلسه ۴ — انواع داده

-- nil
local nothing = nil
print("nil:", nothing, type(nothing))

-- boolean
local isLua = true
local isPython = false
print("booleans:", isLua, isPython)

-- number: integer و float
local int = 42
local float = 3.14
local div = 10 / 4      -- float: 2.5
local idiv = 10 // 4    -- integer: 2
local mod = 10 % 3      -- integer: 1
local pow = 2 ^ 8       -- float: 256.0

print("int:", int, math.type(int))
print("float:", float, math.type(float))
print("div:", div, math.type(div))
print("idiv:", idiv, math.type(idiv))
print("mod:", mod)
print("pow:", pow)

-- string
local s1 = "double"
local s2 = 'single'
local s3 = [[multi
line]]
print("strings:", s1, s2, #s3)

-- table
local array = {10, 20, 30}
local dict = {name = "Saeed", age = 25}
local mixed = {1, 2, 3, x = "hello"}
print("array[1]:", array[1])
print("dict.name:", dict.name)
print("mixed.x:", mixed.x)

-- function
local function greet(name)
  return "Hello, " .. name
end
print("function:", greet("Lua"), type(greet))

-- truthiness
print("\n--- Truthiness ---")
print("nil is falsy:", nil == false)
print("0 is truthy:", 0 == false)
print("empty string truthy:", "" == false)

-- type()
print("\n--- type() ---")
for _, v in ipairs({nil, true, 42, 3.14, "str", {}, print}) do
  print(type(v))
end
