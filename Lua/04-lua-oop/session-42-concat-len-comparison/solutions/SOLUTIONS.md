# پاسخ تمرین‌های جلسه ۴۲

## آسان
```lua
Name.__concat = function(a,b)
  if type(a)=="string" then return a..b.first.." "..b.last end
  -- ...
end
```

### ۲. Len
```lua
Bag.__len = function(self) return #self._items end
```

## متوسط
```lua
Point.__eq = function(a,b) return a.x==b.x and a.y==b.y end
Student.__lt = function(a,b) return a.grade < b.grade end
```

## سخت
```lua
-- concat: handle all type combos
-- comparison: multi-field compare
```
