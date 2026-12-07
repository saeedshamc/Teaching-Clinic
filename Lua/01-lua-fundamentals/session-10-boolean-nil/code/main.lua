-- جلسه ۱۰ — Boolean و Nil

print("=== Truthiness ===")
print("nil == false:", nil == false)    -- false
print("0 == false:", 0 == false)        -- false
print("'' == false:", "" == false)      -- false
print("nil == nil:", nil == nil)        -- true

if 0 then print("0 is truthy") end
if "" then print("'' is truthy") end
if nil then print("never") else print("nil is falsy") end
if false then print("never") else print("false is falsy") end

print("\n=== Logical operators ===")
print("1 and 2:", 1 and 2)          -- 2
print("nil and 2:", nil and 2)      -- nil
print("1 or 2:", 1 or 2)            -- 1
print("nil or 2:", nil or 2)        -- 2
print("false or nil:", false or nil) -- nil
print("0 or 'x':", 0 or "x")        -- 0
print("'' or 'x':", "" or "x")      -- ''

print("\n=== not ===")
print("not nil:", not nil)      -- true
print("not false:", not false)  -- true
print("not 0:", not 0)          -- false
print("not '':", not "")         -- false
print("not true:", not true)    -- false

print("\n=== Default value idiom ===")
local function greet(name)
  name = name or "Guest"
  print("Hello, " .. name)
end
greet("Saeed")
greet()
greet(false)

print("\n=== Existence check ===")
local config = {debug = true, verbose = false}
if config.debug then print("debug mode") end
if config.verbose then print("verbose") else print("not verbose") end
if config.nonexistent then print("exists") else print("not exists") end

print("\n=== Early return ===")
local function process(data)
  if not data then
    print("no data")
    return
  end
  if type(data) ~= "table" then
    print("not a table")
    return
  end
  print("processing table with", #data, "items")
end
process(nil)
process("string")
process({1,2,3})
