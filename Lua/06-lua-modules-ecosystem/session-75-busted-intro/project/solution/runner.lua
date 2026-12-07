-- runner.lua — اجرای تست بدون busted (fallback)
local M = require("module")

local pass, fail = 0, 0
local function test(name, fn)
  local ok, err = pcall(fn)
  if ok then
    pass = pass + 1
    print("PASS: " .. name)
  else
    fail = fail + 1
    print("FAIL: " .. name .. " — " .. tostring(err))
  end
end

local function eq(a, b) if a ~= b then error("expected "..tostring(b).." got "..tostring(a)) end end

test("add", function() eq(M.add(2,3), 5) end)
test("subtract", function() eq(M.subtract(3,2), 1) end)
test("multiply", function() eq(M.multiply(2,3), 6) end)
test("divide", function() eq(M.divide(6,3), 2) end)
test("div by zero", function()
  local ok = pcall(M.divide, 1, 0)
  if ok then error("should have errored") end
end)
test("isEven", function() eq(M.isEven(4), true); eq(M.isEven(5), false) end)
test("clamp", function() eq(M.clamp(3,5,10), 5); eq(M.clamp(15,5,10), 10) end)
test("reverse", function() eq(M.reverse("hello"), "olleh") end)
test("words", function() eq(#M.words("a b c"), 3) end)
test("sum", function() eq(M.sum({1,2,3,4}), 10) end)

print(string.format("\n%d passed, %d failed", pass, fail))
