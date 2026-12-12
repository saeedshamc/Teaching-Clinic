# پاسخ تمرین‌های جلسه ۳۰

## آسان
1. `products.GroupBy(p=>p.Category)`
2. `orders.SelectMany(o=>o.Items)`
3. `ids.Zip(names,(id,n)=>new{id,Name=n})`

## متوسط
4. `customers.Join(orders,c=>c.Id,o=>o.CustomerId,(c,o)=>new{c.Name,o.Total})`
5. `items.Aggregate(0m,(acc,i)=>acc+i.Price*i.Qty)/items.Sum(i=>i.Qty)`

## سخت
```csharp
var top = orders.Join(customers,o=>o.CustomerId,c=>c.Id,(o,c)=>new{o.Total,c.Name})
    .GroupBy(x=>x.Name)
    .Select(g=>new{Name=g.Key,Spent=g.Sum(x=>x.Total)})
    .OrderByDescending(x=>x.Spent)
    .First();
```
