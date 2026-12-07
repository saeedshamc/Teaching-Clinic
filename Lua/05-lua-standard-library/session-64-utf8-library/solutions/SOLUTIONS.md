# پاسخ تمرین‌های جلسه ۶۴

## آسان
```lua
local s = "سلام"
print(utf8.len(s))  -- characters
print(#s)           -- bytes
```

### ۲. Codes
```lua
for i, cp in utf8.codes(s) do print(i, cp) end
```

## متوسط
```lua
utf8.offset(s, n)  -- byte offset of char n
s:gmatch(utf8.charpattern)
```

## سخت
```lua
-- validator: check utf8.len doesn't error
-- reverse: collect chars, reverse, concat
```
