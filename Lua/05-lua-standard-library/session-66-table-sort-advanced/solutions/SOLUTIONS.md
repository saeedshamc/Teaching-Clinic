# پاسخ تمرین‌های جلسه ۶۶

## آسان
```lua
table.sort(t, function(a,b) return a < b end)
table.sort(t, function(a,b) return a > b end)
```

### ۲. Descending
```lua
table.sort(data, function(a,b) return a.score > b.score end)
```

## متوسط
```lua
-- multi-key: if a.x ~= b.x then return a.x < b.x end; return a.y < b.y
-- stable: add _index, compare as tiebreaker
```

## سخت
```lua
-- merge sort: recursive divide and conquer
-- partial: sort only needed portion
```
