# پاسخ تمرین‌های جلسه ۴۸

## آسان
```lua
Shape.new = function() error("abstract") end
Shape.area = function(self) error("must implement") end
```

### ۲. pcall test
```lua
local ok, err = pcall(function() Shape.new() end)
print(ok, err)  -- false, "abstract"
```

## متوسط
```lua
-- template: render() calls header/body/footer
-- interface check: verify methods exist
```

## سخت
```lua
-- default impl: base provides fallback
-- multiple: obj must satisfy multiple contracts
```
