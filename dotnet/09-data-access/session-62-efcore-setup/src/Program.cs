// جلسه ۶۲ — EF Core Setup و Model
using Microsoft.EntityFrameworkCore;

Console.WriteLine("=== EF Core Setup ===");
Console.WriteLine("var options = new DbContextOptionsBuilder<AppDbContext>()");
Console.WriteLine("    .UseSqlite(\"Data Source=app.db\")");
Console.WriteLine("    .Options;");
Console.WriteLine("await using var db = new AppDbContext(options);");
Console.WriteLine("await db.Database.EnsureCreatedAsync();");

// Demo با in-memory یا sqlite
var options = new DbContextOptionsBuilder<AppDbContext>()
    .UseInMemoryDatabase("demo")
    .Options;

await using var db = new AppDbContext(options);
await db.Database.EnsureCreatedAsync();

// Seed data
if (!await db.Users.AnyAsync())
{
    db.Users.AddRange(
        new User { Name = "Ali", Age = 30 },
        new User { Name = "Reza", Age = 25 },
        new User { Name = "Sara", Age = 35 }
    );
    await db.SaveChangesAsync();
}

Console.WriteLine($"\nUsers: {await db.Users.CountAsync()}");
foreach (var u in await db.Users.ToListAsync())
    Console.WriteLine($"  {u.Id}: {u.Name} ({u.Age})");

// Query
var adults = await db.Users.Where(u => u.Age >= 30).ToListAsync();
Console.WriteLine($"\nAdults: {adults.Count}");

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<User> Users => Set<User>();
}

public class User
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Age { get; set; }
}
