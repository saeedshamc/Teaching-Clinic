# جلسه ۶۵ — EF Core: کوئری‌نویسی

## اهداف یادگیری
- LINQ queries با EF Core
- AsNoTracking برای performance
- Projection به DTO
- Raw SQL و FromSql
- Paging با Skip/Take

## پیش‌نیازها
- جلسهٔ ۶۴

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. LINQ Queries

```csharp
// Where
var adults = await db.Users.Where(u => u.Age >= 18).ToListAsync();

// OrderBy
var sorted = await db.Users.OrderBy(u => u.Name).ToListAsync();

// First/Single
var user = await db.Users.FirstOrDefaultAsync(u => u.Id == 1);
var exact = await db.Users.SingleAsync(u => u.Email == "a@b.com");

// Any/Count
bool hasAdults = await db.Users.AnyAsync(u => u.Age >= 18);
int count = await db.Users.CountAsync();
```

## ۲. Projection — Select به DTO

```csharp
// فقط فیلدهای لازم — سریع‌تر
var names = await db.Users
    .Where(u => u.Age >= 18)
    .Select(u => new UserDto(u.Id, u.Name, u.Age))
    .ToListAsync();

public record UserDto(int Id, string Name, int Age);
```

## ۳. AsNoTracking — Performance

```csharp
// بدون tracking — برای read-only queries
var users = await db.Users
    .AsNoTracking()
    .Where(u => u.Age >= 18)
    .ToListAsync();

// ~2x faster برای read-heavy
```

## ۴. Include با Filtering

```csharp
// فقط orders بالای 100
var users = await db.Users
    .Include(u => u.Orders.Where(o => o.Total > 100))
    .ToListAsync();
```

## ۵. Raw SQL

```csharp
// FromSqlRaw — برای complex queries
var users = await db.Users
    .FromSqlRaw("SELECT * FROM Users WHERE Age > {0}", 18)
    .ToListAsync();

// FromSqlInterpolated — safer
var users = await db.Users
    .FromSqlInterpolated($"SELECT * FROM Users WHERE Age > {minAge}")
    .ToListAsync();
```

## ۶. Paging

```csharp
var page = await db.Users
    .OrderBy(u => u.Id)
    .Skip((pageNumber - 1) * pageSize)
    .Take(pageSize)
    .ToListAsync();
```

## ۷. GroupBy و Aggregate

```csharp
var stats = await db.Users
    .GroupBy(u => u.Age / 10 * 10)   // decade
    .Select(g => new { AgeGroup = g.Key, Count = g.Count() })
    .ToListAsync();
```

## ۸. Best Practices

- `AsNoTracking` برای read-only
- `Select` برای projection — فقط فیلدهای لازم
- `Include` فقط وقتی لازم است — eager loading overhead
- `FromSql` برای complex queries که LINQ نمی‌تواند

## جمع‌بندی
- LINQ برای most queries
- AsNoTracking برای performance
- Select برای DTO projection
- FromSql برای raw SQL
- جلسهٔ بعد: EF Core Performance
