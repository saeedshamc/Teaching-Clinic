# جلسه ۶۴ — EF Core: روابط (Relations)

## اهداف یادگیری
- One-to-Many, Many-to-Many, One-to-One
- Navigation properties
- Include و ThenInclude برای eager loading
- Fixup خودکار relationships

## پیش‌نیازها
- جلسهٔ ۶۳

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. One-to-Many

```csharp
public class User
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public List<Order> Orders { get; set; } = new();  // navigation
}

public class Order
{
    public int Id { get; set; }
    public string Product { get; set; } = "";
    public int UserId { get; set; }                 // FK
    public User User { get; set; } = null!;          // navigation
}
```

## ۲. Many-to-Many

```csharp
public class Student
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public List<Course> Courses { get; set; } = new();
}

public class Course
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public List<Student> Students { get; set; } = new();
}

// EF Core creates join table automatically
```

## ۳. One-to-One

```csharp
public class User
{
    public int Id { get; set; }
    public UserProfile? Profile { get; set; }
}

public class UserProfile
{
    public int Id { get; set; }
    public string Bio { get; set; } = "";
    public int UserId { get; set; }
    public User User { get; set; } = null!;
}
```

## ۴. Include — Eager Loading

```csharp
// Include orders
var users = await db.Users
    .Include(u => u.Orders)
    .ToListAsync();

// ThenInclude برای nested
var users = await db.Users
    .Include(u => u.Orders)
    .ThenInclude(o => o.Items)
    .ToListAsync();

// Multiple includes
var data = await db.Users
    .Include(u => u.Orders)
    .Include(u => u.Profile)
    .ToListAsync();
```

## ۵. Explicit Loading

```csharp
var user = await db.Users.FirstAsync();
await db.Entry(user).Collection(u => u.Orders).LoadAsync();
```

## ۶. Lazy Loading

```csharp
// نیاز به UseLazyLoadingProxies
// services.AddDbContext<AppDbContext>(o => o.UseLazyLoadingProxies());
// navigation property auto-loads when accessed
```

## ۷. Fluent API برای Relations

```csharp
modelBuilder.Entity<Order>()
    .HasOne(o => o.User)
    .WithMany(u => u.Orders)
    .HasForeignKey(o => o.UserId)
    .OnDelete(DeleteBehavior.Cascade);   // یا Restrict, SetNull
```

## ۸. Delete Behaviors

| Behavior | Effect |
|---|---|
| Cascade | Delete children when parent deleted |
| Restrict | Prevent delete if children exist |
| SetNull | Set FK to null |
| NoAction | Database default |

## ۹. Query Examples

```csharp
// Users with orders
var usersWithOrders = await db.Users
    .Where(u => u.Orders.Any())
    .Include(u => u.Orders)
    .ToListAsync();

// Orders by user
var userOrders = await db.Orders
    .Where(o => o.UserId == userId)
    .ToListAsync();
```

## جمع‌بندی
- Navigation properties برای object graph
- Include برای eager loading
- Fluent API برای configuration
- جلسهٔ بعد: EF Core Querying
