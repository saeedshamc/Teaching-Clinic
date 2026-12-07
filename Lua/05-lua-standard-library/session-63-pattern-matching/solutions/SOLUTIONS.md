# پاسخ تمرین‌های جلسه ۶۳

## آسان
```lua
("hello 123"):match("(%d+)")
for word in ("a b c"):gmatch("%a+") do print(word) end
```

### ۲. Gmatch
```lua
for k, v in ("a=1,b=2"):gmatch("(%w+)=(%w+)") do print(k,v) end
```

## متوسط
```lua
("hello"):gsub("l", "L")
-- URL: match protocol, host, path
```

## سخت
```lua
-- CSV: gmatch "([^,]+)"
-- email: "%f[%w][%w%.]+@[%w%.]+%f[%A]"
```
