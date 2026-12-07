# پاسخ تمرین‌های جلسه ۷۷

## آسان
```bash
luarocks install busted
busted
```

```lua
-- spec/example_spec.lua
describe("example", function()
  it("works", function()
    assert.are.equal(1, 1)
  end)
end)
```

## متوسط
```lua
describe("outer", function()
  describe("inner", function()
    it("deep test", function()
      assert.is_true(true)
    end)
  end)
end)
```

## سخت
```lua
before_each(function()
  -- setup
end)
after_each(function()
  -- teardown
end)
```
