-- جلسه ۷۷ — busted intro
-- اگر busted نصب باشد: luarocks install busted && busted
-- این فایل بدون busted هم کار می‌کند (شبیه‌سازی ساختار)

print("=== busted — فریمورک تست Lua ===")

-- شبیه‌سازی describe/it
local function describe(name, fn)
  print("\n" .. name)
  fn()
end

local function it(name, fn)
  io.write("  " .. name .. " ... ")
  local ok, err = pcall(fn)
  if ok then
    print("PASS")
  else
    print("FAIL: " .. tostring(err))
  end
end

-- assertionهای ساده
local function assert_equal(expected, actual)
  if expected ~= actual then
    error("expected " .. tostring(expected) .. ", got " .. tostring(actual))
  end
end

local function assert_true(v) assert_equal(true, v) end
local function assert_false(v) assert_equal(false, v) end
local function assert_nil(v) assert_equal(nil, v) end

describe("Math operations", function()
  it("adds numbers", function()
    assert_equal(4, 2 + 2)
  end)
  it("subtracts", function()
    assert_equal(3, 5 - 2)
  end)
  it("multiplies", function()
    assert_equal(12, 3 * 4)
  end)
end)

describe("String operations", function()
  it("uppercases", function()
    assert_equal("HELLO", string.upper("hello"))
  end)
  it("finds substring", function()
    assert_equal(7, string.find("hello world", "world"))
  end)
end)

describe("Table operations", function()
  it("inserts and gets", function()
    local t = {}
    table.insert(t, "a")
    table.insert(t, "b")
    assert_equal("a", t[1])
    assert_equal(2, #t)
  end)
  it("sorts", function()
    local t = {3, 1, 2}
    table.sort(t)
    assert_equal(1, t[1])
    assert_equal(3, t[3])
  end)
end)

print("\n=== busted syntax reference ===")
print([[
describe("module", function()
  it("does something", function()
    assert.are.equal(1, 1)
    assert.is_true(true)
    assert.has_error(function() error() end)
  end)
end)

-- setup/teardown
before_each(function() ... end)
after_each(function() ... end)

-- async
it("async test", function(done)
  timer.after(0, done)
end)
]])

print("\nSESSION77-OK")
