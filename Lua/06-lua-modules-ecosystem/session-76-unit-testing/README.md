# جلسه ۷۸ — Unit Testing با busted

## اهداف یادگیری
- ساختار spec file کامل
- describe/it و nested blocks
- pending/focused tests
- helper functions و shared setup
- assertionهای پیشرفته

## پیش‌نیازها
- جلسه‌های ۱ تا ۷۷

## ساختار spec file

```lua
local mod = require("mod")

describe("mod", function()
  -- state مشترک برای همهٔ تست‌های این describe
  local state

  before_each(function()
    state = mod.new()  -- setup قبل از هر تست
  end)

  after_each(function()
    state = nil       -- cleanup
  end)

  describe("sub-feature", function()
    it("works", function()
      assert.is_not_nil(state)
    end)
  end)

  -- تست معلق (skip)
  pending("future feature", function()
    -- هنوز پیاده نشده
  end)

  -- تست فقط این (focus)
  -- it.only("debug this", function() ... end)
end)
```

## assertionهای پیشرفته

```lua
assert.are.equal(4, 2+2)           -- equality
assert.are.same({1,2}, {1,2})      -- deep equality برای table
assert.is_true(x) / is_false(x)
assert.is_nil(x) / is_not_nil(x)
assert.has_error(fn, "msg")        -- error با پیام خاص
assert.has_no_error(fn)
assert.matches("pattern", str)
assert.near(3.14, actual, 0.01)    -- تقریب اعشاری
```

## الگوی AAA

```lua
it("calculates total", function()
  -- Arrange
  local cart = Cart.new()
  cart:add(Item.new("book", 10))

  -- Act
  local total = cart:total()

  -- Assert
  assert.are.equal(10, total)
end)
```

## کد این جلسه

`code/main.lua` — نمونه‌های کامل unit test.
`project/solution/` — test suite واقعی.
