-- runner.lua — اجرای تست بدون busted
package.path = ".;./?.lua;" .. package.path
local Cart = require("cart")

local pass, fail = 0, 0
local function test(name, fn)
  local cart = Cart.new()
  local ok, err = pcall(function() fn(cart) end)
  if ok then pass = pass + 1; print("PASS: " .. name)
  else fail = fail + 1; print("FAIL: " .. name .. " — " .. tostring(err)) end
end
local function eq(a, b) if a ~= b then error("expected "..tostring(b).." got "..tostring(a)) end end

test("add new", function(c) c:add("1","book",10); eq(c:get("1").qty, 1) end)
test("add qty", function(c) c:add("1","b",10); c:add("1","b",10,2); eq(c:get("1").qty, 3) end)
test("remove all", function(c) c:add("1","b",10,2); c:remove("1",2); eq(c:get("1"), nil) end)
test("remove missing", function(c) eq(c:remove("9"), false) end)
test("subtotal", function(c) c:add("1","b",10,2); c:add("2","p",5,3); eq(c:subtotal(), 35) end)
test("discount", function(c) c:add("1","b",100); c:addDiscount("S10",10); eq(c:total("S10"), 90) end)
test("empty", function(c) eq(c:isEmpty(), true) end)
test("count", function(c) c:add("1","a",1,3); c:add("2","b",1,2); eq(c:itemCount(), 5) end)

print(string.format("\n%d passed, %d failed", pass, fail))
