# پاسخ تمرین‌های جلسه ۴۳

## آسان
```lua
Range.__pairs = function(self)
  local i = self.start
  return function() 
    if i <= self.stop then
      local v = i; i = i + self.step; return v, v*v
    end
  end
end
```

### ۲. Matrix
```lua
Matrix.__ipairs = function(self)
  local i = 0
  return function() i = i + 1; if i <= self.rows then return i, self.data[i] end end
end
```

## متوسط
```lua
-- custom iterator: return function, state, control
-- sparse: sort keys first
```

## سخت
```lua
-- complex state: multiple iterators
-- filtered: skip nil values
```
