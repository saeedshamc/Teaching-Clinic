# جلسه ۷۹ — Mock و Stub با luassert

## اهداف یادرسی
- تفاوت mock، stub، spy
- luassert.mock برای جایگزینی ماژول
- stub برای توابع خاص
- spy برای بررسی فراخوانی

## پیش‌نیازها
- جلسه‌های ۱ تا ۷۸

## مفاهیم

| ابزار | کاربرد |
|---|---|
| **stub** | جایگزینی تابع با پیاده‌سازی ساده |
| **mock** | stub + بررسی فراخوانی (expectation) |
| **spy** | wraps تابع اصلی و فراخوانی‌ها را ثبت می‌کند |

## مثال با luassert

```lua
local mock = require("luassert.mock")
local mymod = require("mymod")

-- stub کردن تابع
stub(mymod, "fetch").returns({data = "test"})

-- mock با انتظار
local m = mock(mymod, "save")
m:expects("called"):with("arg1", "arg2")

-- بعد از تست
mymod.fetch:revert()
mymod.save:revert()
```

## الگوی dependency injection

به جای mock کردن، بهتر است dependency را inject کنید:

```lua
-- خوب: inject dependency
function UserService.new(db) self.db = db end
function UserService:getUser(id) return self.db:find(id) end

-- در تست:
local fakeDB = { find = function(id) return {id=id, name="test"} end }
local svc = UserService.new(fakeDB)
```

## کد این جلسه

`code/main.lua` — پیاده‌سازی mini mock framework + مثال‌ها.
`project/solution/` — تست با dependency injection.
