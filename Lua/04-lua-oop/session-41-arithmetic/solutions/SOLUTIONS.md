# پاسخ تمرین‌های جلسه ۴۱

## آسان
```lua
Vec.__add = function(a,b) return Vec.new(a.x+b.x, a.y+b.y) end
```

### ۲. Scalar mul
```lua
Vec.__mul = function(a,s) return Vec.new(a.x*s, a.y*s) end
```

## متوسط
```lua
-- Complex: (a+bi)(c+di) = (ac-bd) + (ad+bc)i
-- Money: store cents, format as dollars
```

## سخت
```lua
Scale.__pow = function(a,b) return Scale.new(a.x^b) end
-- mixed: check type(a)/type(b)
```
