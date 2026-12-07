# پاسخ تمرین‌های جلسه ۸۰

## آسان
```lua
-- fixtures/users.lua
return {{name="Ali", email="a@t.com"}}
```

### ۲. before_each
```lua
before_each(function()
  db:clearAll()
  for _, u in ipairs(fixtures) do db:insert("users", u) end
end)
```

## متوسط
```lua
-- integration: service + repo + db
local svc = UserService.new(repo)
repo = UserRepo.new(db)
```

## سخت
```lua
-- transaction: BEGIN ... ROLLBACK in after_each
-- factory: function makeUser(overrides) ... end
```
