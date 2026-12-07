# پاسخ تمرین‌های جلسه ۶۲

## آسان
```lua
string.format("%d", 42)
string.format("%5d", 42)
string.format("%-5d", 42)
```

### ۲. Alignment
```lua
string.format("%05d", 42)   -- zero-pad
string.format("%10.2f", 3.14)
```

## متوسط
```lua
string.format("%-10s %5d %8.1f", name, age, score)
-- currency: string.format("$%.2f", cents/100)
```

## سخت
```lua
-- progress: string.rep + format
-- date: custom format function
```
