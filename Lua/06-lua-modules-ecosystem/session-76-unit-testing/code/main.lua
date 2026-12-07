-- جلسه ۷۸ — Unit Testing با busted
-- این فایل نمونه‌های ساختاری را نشان می‌دهد

print("=== الگوهای Unit Testing ===\n")

-- ماژول تحت تست
local Inventory = {}
Inventory.__index = Inventory

function Inventory.new()
  return setmetatable({items = {}, capacity = 10}, Inventory)
end

function Inventory:add(name, qty)
  if self.count + qty > self.capacity then
    return false, "capacity exceeded"
  end
  self.items[name] = (self.items[name] or 0) + qty
  self.count = self.count or 0
  self.count = self.count + qty
  return true
end

function Inventory:remove(name, qty)
  qty = qty or 1
  if not self.items[name] or self.items[name] < qty then
    return false, "not enough items"
  end
  self.items[name] = self.items[name] - qty
  if self.items[name] == 0 then self.items[name] = nil end
  self.count = self.count - qty
  return true
end

function Inventory:get(name) return self.items[name] or 0 end
function Inventory:total() return self.count or 0 end
function Inventory:isEmpty() return self:total() == 0 end

-- شبیه‌سازی تست‌ها
local function test(name, fn)
  local inv = Inventory.new()
  local ok, err = pcall(function() fn(inv) end)
  if ok then print("  PASS: " .. name)
  else print("  FAIL: " .. name .. " — " .. tostring(err)) end
end

local function eq(a, b, msg)
  if a ~= b then error((msg or "assertion failed") .. ": expected " .. tostring(b) .. " got " .. tostring(a)) end
end

print("describe('Inventory')")
test("add item", function(inv)
  eq(inv:add("apple", 3), true)
  eq(inv:get("apple"), 3)
end)

test("remove item", function(inv)
  inv:add("apple", 5)
  eq(inv:remove("apple", 2), true)
  eq(inv:get("apple"), 3)
end)

test("remove non-existent fails", function(inv)
  eq(inv:remove("banana"), false)
end)

test("capacity limit", function(inv)
  inv.capacity = 5
  inv:add("apple", 3)
  local ok = inv:add("banana", 3)
  eq(ok, false)
end)

test("isEmpty", function(inv)
  eq(inv:isEmpty(), true)
  inv:add("apple", 1)
  eq(inv:isEmpty(), false)
end)

test("total count", function(inv)
  inv:add("apple", 3)
  inv:add("banana", 2)
  eq(inv:total(), 5)
end)

print("\n=== ساختار کامل spec file ===")
print([[
-- spec/inventory_spec.lua
local Inventory = require("inventory")

describe("Inventory", function()
  local inv
  before_each(function() inv = Inventory.new() end)
  after_each(function() inv = nil end)

  describe("add", function()
    it("adds items", function()
      assert.is_true(inv:add("apple", 3))
      assert.are.equal(3, inv:get("apple"))
    end)
  end)

  describe("remove", function()
    it("removes items", function()
      inv:add("apple", 5)
      assert.is_true(inv:remove("apple", 2))
      assert.are.equal(3, inv:get("apple"))
    end)
  end)
end)
]])

print("SESSION78-OK")
