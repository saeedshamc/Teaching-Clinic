# پاسخ تمرین‌های جلسه ۲۹

## آسان
1. `Enumerable.Range(1,100).Where(n=>n%7==0)`
2. `nums.Select(n=>n*n).Sum()`
3. `names.OrderBy(n=>n).Take(3)`

## متوسط
4. `students.GroupBy(s=>s.Grade).Select(g=>new{Grade=g.Key,Count=g.Count()})`
5. `matrix.SelectMany(row=>row)` یا `list.SelectMany(x=>x.Items)`

## سخت
```csharp
products.Where(p=>p.Category=="Electronics")
        .OrderBy(p=>p.Price)
        .Select(p=>p.Name)
        .Take(5)
        .ToList();
```
