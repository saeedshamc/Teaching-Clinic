# پاسخ تمرین‌های جلسه ۳۱

## آسان
1. `from s in students where s.Age>18 select s.Name`
2. `from c in customers join o in orders on c.Id equals o.CustomerId select new{c.Name,o.Total}`
3. `from s in students group s by s.Grade into g select new{Grade=g.Key,Count=g.Count()}`

## متوسط
4. `from s in students let mid=s.MidTerm*0.4+s.Final*0.6 where mid>=15 select new{s.Name,mid}`
5. `from s in students where s.Grade>10 into good group good by good.Age/10*10`

## سخت
```csharp
from c in customers
join o in orders on c.Id equals o.CustomerId into orderGroup
from o in orderGroup.DefaultIfEmpty()
group o by c.Name into g
where g.Count(x=>x!=null)>2
orderby g.Sum(x=>x?.Total??0) descending
select new{Name=g.Key,OrderCount=g.Count(x=>x!=null),Total=g.Sum(x=>x?.Total??0)}
```
