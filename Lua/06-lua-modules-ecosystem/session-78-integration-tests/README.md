# جلسه ۸۰ — Integration Test و Fixture

## اهداف یادگیری
- تفاوت unit test و integration test
- fixture برای دادهٔ تست
- setup/teardown برای stateful tests
- test database و file fixtures

## پیش‌نیازها
- جلسه‌های ۱ تا ۷۹

## Unit vs Integration

| نوع | چه چیزی تست می‌شود |
|---|---|
| Unit | یک تابع/کلاس به تنهایی |
| Integration | چند کامپوننت با هم |

## Fixture

دادهٔ آماده برای تست:

```lua
-- fixtures/users.lua
return {
  {id=1, name="Ali", email="ali@test.com"},
  {id=2, name="Sara", email="sara@test.com"},
}
```

```lua
-- spec/user_service_spec.lua
local users = require("fixtures.users")
local db = require("db")

describe("UserService", function()
  local service

  before_each(function()
    db:clear()  -- پاک کردن DB
    for _, u in ipairs(users) do db:insert(u) end
    service = UserService.new(db)
  end)

  it("finds user by email", function()
    local user = service:findByEmail("ali@test.com")
    assert.are.equal("Ali", user.name)
  end)
end)
```

## File-based fixture

```lua
-- fixtures/config.json
{
  "database": {"host": "localhost", "port": 5432},
  "cache": {"ttl": 300}
}
```

## کد این جلسه

`code/main.lua` — integration test examples.
`project/solution/` — test suite با fixtures.
