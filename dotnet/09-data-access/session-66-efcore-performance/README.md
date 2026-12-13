# جلسه ۶۶ — EF Core: Performance

## اهداف یادگیری
- N+1 problem و راه‌حل آن
- AsNoTracking و compiled queries
- Batch operations
- Indexes و query optimization

## پیش‌نیازها
- جلسهٔ ۶۵

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. N+1 Problem

```csharp
// ❌ N+1 — برای هر user یک query برای orders
var users = await db.Users.ToListAsync();
foreach (var user in users)
{
    var orders = await db.Orders.Where(o => o.UserId == user.Id).ToListAsync();
    // 1 + N queries!
}

// ✅ Include — یک query با JOIN
var users = await db.Users.Include(u => u.Orders).ToListAsync();
```

## ۲. AsNoTracking

```csharp
// بدون tracking — ~2x faster
var users = await db.Users.AsNoTracking().ToListAsync();

// برای read-only scenarios
```

## ۳. Compiled Queries

```csharp
// Pre-compiled query — faster برای repeated queries
private static readonly Func<AppDbContext, int, Task<User?>> GetUserById =
    EF.CompileAsyncQuery((AppDbContext db, int id) =>
        db.Users.FirstOrDefault(u => u.Id == id));

// Usage
var user = await GetUserById(db, 1);
```

## ۴. Batch Operations

```csharp
// Insert چند record
var users = Enumerable.Range(1, 100).Select(i => new User { Name = $"User{i}" });
db.Users.AddRange(users);
await db.SaveChangesAsync();   // یک batch — نه ۱۰۰ SaveChanges

// Update/Delete — ExecuteUpdate/ExecuteDelete (EF Core 7+)
await db.Users.Where(u => u.Age < 18).ExecuteDeleteAsync();
await db.Users.Where(u => u.IsActive).ExecuteUpdateAsync(s => s.SetProperty(u => u.LastLogin, DateTime.Now));
```

## ۵. Indexes

```csharp
// Fluent API
modelBuilder.Entity<User>()
    .HasIndex(u => u.Email)
    .IsUnique();

// یا attribute
public class User
{
    [Index(nameof(Email))]
    public string Email { get; set; }
}
```

## ۶. Split Queries

```csharp
// برای large collections — جلوگیری از Cartesian explosion
var users = await db.Users
    .AsSplitQuery()   // چند query جداگانه
    .Include(u => u.Orders)
    .Include(u => u.Posts)
    .ToListAsync();
```

## ۷. Best Practices

- `AsNoTracking` برای read-only
- `Include` برای relations — نه lazy loading در loops
- `ExecuteUpdate/Delete` برای bulk operations
- Indexes برای frequently queried columns
- `AsSplitQuery` برای multiple includes

## ۸. Profiling

```csharp
// Logging SQL queries
db.Database.SetCommandTimeout(TimeSpan.FromSeconds(30));
// یا در DbContext constructor:
// options.LogTo(Console.WriteLine, LogLevel.Information);
```

## جمع‌بندی
- N+1 = silent killer — Include استفاده کنید
- AsNoTracking برای read-only
- ExecuteUpdate/Delete برای bulk
- Indexes برای performance
- جلسهٔ بعد: SQL Server
