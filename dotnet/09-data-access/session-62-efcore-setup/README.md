# جلسه ۶۲ — EF Core: Setup و Model

## اهداف یادگیری
- EF Core چیست و DbContext
- Entity classes و Fluent API
- DbSet و relationships اولیه
- SQLite برای development (بدون server)

## پیش‌نیازها
- جلسهٔ ۶۱

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. EF Core نصب

```bash
dotnet add package Microsoft.EntityFrameworkCore.Sqlite
dotnet add package Microsoft.EntityFrameworkCore.Design
```

## ۲. DbContext

```csharp
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Order> Orders => Set<Order>();
}
```

## ۳. Entity Classes

```csharp
public class User
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Age { get; set; }
    public List<Order> Orders { get; set; } = new();
}

public class Order
{
    public int Id { get; set; }
    public string Product { get; set; } = "";
    public decimal Price { get; set; }
    public int UserId { get; set; }
    public User User { get; set; } = null!;
}
```

## ۴. Fluent API — OnModelCreating

```csharp
protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    modelBuilder.Entity<User>()
        .Property(u => u.Name)
        .IsRequired()
        .HasMaxLength(100);

    modelBuilder.Entity<Order>()
        .HasOne(o => o.User)
        .WithMany(u => u.Orders)
        .HasForeignKey(o => o.UserId);
}
```

## ۵. Program.cs Setup

```csharp
var builder = WebApplication.CreateBuilder(args);  // یا console
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite("Data Source=app.db"));
```

برای console app:
```csharp
var options = new DbContextOptionsBuilder<AppDbContext>()
    .UseSqlite("Data Source=app.db")
    .Options;
await using var db = new AppDbContext(options);
```

## ۶. CRUD با EF Core

```csharp
// Create
var user = new User { Name = "Ali", Age = 30 };
db.Users.Add(user);
await db.SaveChangesAsync();

// Read
var users = await db.Users.Where(u => u.Age > 18).ToListAsync();

// Update
user.Age = 31;
await db.SaveChangesAsync();

// Delete
db.Users.Remove(user);
await db.SaveChangesAsync();
```

## ۷. SQLite برای Development

- بدون server — فایل `.db`
- مناسب testing و development
- برای production → SQL Server یا PostgreSQL

## ۸. Database Creation

```csharp
// EnsureCreated — فقط برای dev (بدون migrations)
await db.Database.EnsureCreatedAsync();

// یا با migrations — جلسهٔ بعد
```

## جمع‌بندی
- DbContext = unit of work + repository
- DbSet<T> = table access
- Fluent API برای configuration
- SQLite برای local dev
- جلسهٔ بعد: Migrations
