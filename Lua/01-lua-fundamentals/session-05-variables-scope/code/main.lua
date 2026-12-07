-- جلسه ۵ — متغیرها و Scope

-- Local vs Global
local localVar = 10
globalVar = 20

print("local:", localVar)      -- 10
print("global:", globalVar)    -- 20
print("_G.globalVar:", _G.globalVar)  -- 20

-- Scope در if block
print("\n--- Scope ---")
local outer = 1
if true then
  local inner = 2
  print("outer:", outer, "inner:", inner)
end
-- print(inner)  -- ERROR: inner is nil

-- Shadowing
print("\n--- Shadowing ---")
local x = 10
print("outer x:", x)  -- 10

if true then
  local x = 20
  print("inner x:", x)  -- 20
end

print("outer x after:", x)  -- 10

-- Upvalue در closure
print("\n--- Closure ---")
local function makeCounter()
  local count = 0
  return function()
    count = count + 1
    return count
  end
end

local counter = makeCounter()
print("counter:", counter())  -- 1
print("counter:", counter())  -- 2
print("counter:", counter())  -- 3

-- for loop scope
print("\n--- For loop scope ---")
for i = 1, 3 do
  local doubled = i * 2
  print("i:", i, "doubled:", doubled)
end
-- print(i)  -- ERROR: i is nil

-- Nested functions
print("\n--- Nested functions ---")
local function outer_func()
  local outer_var = "outer"
  local function inner_func()
    print("inner sees:", outer_var)  -- upvalue
  end
  inner_func()
end
outer_func()
