// جلسه ۶۵ — EF Core Querying
using Microsoft.EntityFrameworkCore;

var options = new DbContextOptionsBuilder<ShopContext>()
    .UseInMemoryDatabase("shop")
    .Options;

await using var db = new ShopContext(options);
await db.Database.EnsureCreatedAsync();

// Seed
for (int i = 1; i <= 10; i++)
{
    db.Customers.Add(new Customer { Name = $"Customer{i}", Email = $"c{i}@test.com" });
}
await db.SaveChangesAsync();

// ۱. Basic queries
Console.WriteLine("=== LINQ Queries ===");
var all = await db.Customers.ToListAsync();
Console.WriteLine($"Total: {all.Count}");

var first = await db.Customers.FirstOrDefaultAsync(c => c.Id == 1);
Console.WriteLine($"First: {first?.Name}");

// ۲. Projection
Console.WriteLine("\n=== Projection ===");
var names = await db.Customers
    .Select(c => new { c.Id, c.Name })
    .ToListAsync();
Console.WriteLine($"Projected: {names.Count} items");

// ۳. AsNoTracking
Console.WriteLine("\n=== AsNoTracking ===");
var noTrack = await db.Customers.AsNoTracking().ToListAsync();
Console.WriteLine($"NoTracking: {noTrack.Count} items");

// ۴. Paging
Console.WriteLine("\n=== Paging ===");
var page1 = await db.Customers.OrderBy(c => c.Id).Skip(0).Take(3).ToListAsync();
var page2 = await db.Customers.OrderBy(c => c.Id).Skip(3).Take(3).ToListAsync();
Console.WriteLine($"Page1: {page1.Count}, Page2: {page2.Count}");

// ۵. Count/Any
Console.WriteLine("\n=== Aggregates ===");
int count = await db.Customers.CountAsync();
bool hasAli = await db.Customers.AnyAsync(c => c.Name.Contains("Ali"));
Console.WriteLine($"Count: {count}, HasAli: {hasAli}");

public class ShopContext : DbContext
{
    public ShopContext(DbContextOptions<ShopContext> options) : base(options) { }
    public DbSet<Customer> Customers => Set<Customer>();
}

public class Customer
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Email { get; set; } = "";
}
