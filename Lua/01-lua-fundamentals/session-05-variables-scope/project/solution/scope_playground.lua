-- پروژهٔ جلسه ۵ — Scope Playground
print("=== Scope Playground ===")

-- Local vs Global
local localVar = "I'm local"
globalVar = "I'm global"
print("localVar:", localVar)
print("globalVar:", globalVar)
print("_G.globalVar:", _G.globalVar)

-- Shadowing demo
local x = "outer"
print("\nBefore if: x =", x)
if true then
  local x = "inner"
  print("Inside if: x =", x)
end
print("After if: x =", x)

-- Closure counter
local function makeCounter(start)
  local count = start or 0
  return function(step)
    count = count + (step or 1)
    return count
  end
end

local c1 = makeCounter(10)
local c2 = makeCounter(100)
print("\nCounter 1:", c1(), c1(), c1())
print("Counter 2:", c2(), c2())

-- _ENV check
print("\n_ENV type:", type(_ENV))
print("_ENV == _G:", _ENV == _G)
