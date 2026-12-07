# پاسخ تمرین‌های جلسه ۷۸

## آسان
```lua
local M = require("module")
describe("M", function()
  local m
  before_each(function() m = M.new() end)
  it("works", function()
    assert.is_not_nil(m)
  end)
end)
```

### ۲. Table comparison
```lua
assert.are.same({1,2,3}, result)
```

## متوسط
```lua
-- parameterized
describe("add", function()
  local cases = {{1,2,3}, {0,0,0}, {-1,1,0}}
  for _, c in ipairs(cases) do
    it(string.format("%d+%d=%d", c[1], c[2], c[3]), function()
      assert.are.equal(c[3], M.add(c[1], c[2]))
    end)
  end
end)
```

## سخت
```lua
pending("not implemented", function() end)
it.only("focus", function() end)
```
