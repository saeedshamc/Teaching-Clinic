# پاسخ تمرین‌های جلسه ۵۰

## آسان
```lua
Shape.new = function() error("abstract") end
Circle = setmetatable({}, {__index = Shape})
```

### ۲. Implement
```lua
function Circle:area() return math.pi * self.r^2 end
```

## متوسط
```lua
-- contains: distance check for circle, bounds for rect
-- sort: table.sort(shapes, function(a,b) return a:area() < b:area() end)
```

## سخت
```lua
-- compound: iterate shapes, sum areas
-- eq: compare type + dimensions
```
