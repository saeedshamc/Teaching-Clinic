# جلسه ۷۷ — busted: فریمورک تست Lua

## اهداف یادگیری
- busted چیست و ساختار آن
- describe/it blocks
- assertionها با luassert
- اجرای تست‌ها

## پیش‌نیازها
- جلسه‌های ۱ تا ۷۶

## نصب و راه‌اندازی

```bash
luarocks install busted
busted --version
```

## ساختار تست

```
project/
├── src/
│   └── mymodule.lua
└── spec/
    └── mymodule_spec.lua
```

## مثال پایه

```lua
-- spec/mymodule_spec.lua
local mymodule = require("mymodule")

describe("mymodule", function()
  it("adds two numbers", function()
    assert.are.equal(4, mymodule.add(2, 2))
  end)

  it("concatenates strings", function()
    assert.are.equal("hello world", mymodule.concat("hello", "world"))
  end)
end)
```

```bash
busted                    # همهٔ تست‌ها
busted spec/mymodule_spec.lua  # فایل خاص
busted -o gtest           # فرمت دیگر
```

## assertionهای luassert

```lua
assert.are.equal(expected, actual)
assert.are.same(expected_table, actual_table)
assert.is_true(value)
assert.is_false(value)
assert.is_nil(value)
assert.is_not_nil(value)
assert.has_error(function() error("x") end)
assert.matches("pattern", string)
```

## کد این جلسه

`code/main.lua` — نمونهٔ تست بدون busted (شبیه‌سازی) + مثال busted.
`project/solution/` — تست واقعی با busted-style.
