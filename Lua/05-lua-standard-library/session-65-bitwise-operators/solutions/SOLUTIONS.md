# پاسخ تمرین‌های جلسه ۶۵

## آسان
```lua
print(5 & 3)  -- 1
print(5 | 3)  -- 7
print(5 ~ 3)  -- 6
print(5 << 1) -- 10
```

### ۲. Shifts
```lua
print(8 >> 2)  -- 2
print(1 << 4)  -- 16
```

## متوسط
```lua
-- flags: READ=1, WRITE=2, EXEC=4
-- hasPerm: (perms & perm) ~= 0
-- setBit: n | (1 << pos)
```

## سخت
```lua
-- hash: iterate bytes, mix with shifts
-- packing: (a << 24) | (b << 16) | (c << 8) | d
```
