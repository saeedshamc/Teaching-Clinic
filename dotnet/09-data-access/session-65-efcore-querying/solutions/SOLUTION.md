# پاسخ تمرین‌های جلسه ۶۵

1. `Where(u => u.Age > 18)`, `OrderBy(u => u.Name)`, `Select(u => u.Name)`
2. بدون change tracking — ~2x faster برای read-only
3. `.Skip((page-1)*size).Take(size)`
4. `Include(u => u.Orders).ThenInclude(o => o.Items)`
5. `FromSqlInterpolated($"SELECT * FROM T WHERE X = {val}")`
6. `GroupBy(u => u.Category).Select(g => new { Cat = g.Key, Total = g.Sum(...) })`
