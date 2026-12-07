# پاسخ تمرین‌های جلسه ۴

## آسان

### ۱. type()
```lua
print(type(nil))       -- nil
print(type(true))      -- boolean
print(type(42))        -- number
print(type("hi"))      -- string
print(type({}))        -- table
```

### ۲. integer vs float
```lua
print(math.type(10))     -- integer
print(math.type(10.0))   -- float
print(math.type(10/2))   -- float (5.0)
print(math.type(10//2))  -- integer (5)
```

## متوسط

### ۳. / vs //
```lua
print(7 / 2)    -- 3.5
print(7 // 2)   -- 3
print(-7 / 2)   -- -3.5
print(-7 // 2)  -- -4 (floor division)
```

### ۴. Multiline string
```lua
local s = [[
line 1
line 2
line 3
]]
```

## سخت

### ۵. Infinity
```lua
print(math.huge)   -- inf
print(-math.huge)  -- -inf
```

### ۶. NaN
```lua
print(0/0)  -- -nan یا nan (بسته به پلتفرم)
print(0/0 == 0/0)  -- false (NaN != NaN)
```
