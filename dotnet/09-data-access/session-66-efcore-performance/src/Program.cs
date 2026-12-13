// جلسه ۶۶ — EF Core Performance
using Microsoft.EntityFrameworkCore;
using System.Diagnostics;

var options = new DbContextOptionsBuilder<PerfContext>()
    .UseInMemoryDatabase("perf")
    .Options;

await using var db = new PerfContext(options);
await db.Database.EnsureCreatedAsync();

// Seed 100 users با orders
var sw = Stopwatch.StartNew();
for (int i = 1; i <= 100; i++)
{
    var user = new User { Name = $"User{i}" };
    for (int j = 1; j <= 5; j++)
        user.Orders.Add(new Order { Product = $"Product{j}", Price = 10m * j });
    db.Users.Add(user);
}
await db.SaveChangesAsync();
sw.Stop();
Console.WriteLine($"Seeded 100 users: {sw.ElapsedMilliseconds}ms");

// N+1 problem demo
sw.Restart();
var users1 = await db.Users.ToListAsync();
foreach (var usr in users1)
{
    var orders = await db.Orders.Where(o => o.UserId == usr.Id).ToListAsync();
}
sw.Stop();
Console.WriteLine($"N+1 pattern: {sw.ElapsedMilliseconds}ms (slow!)");

// Include — one query
sw.Restart();
var users2 = await db.Users.Include(u => u.Orders).AsNoTracking().ToListAsync();
sw.Stop();
Console.WriteLine($"Include + AsNoTracking: {sw.ElapsedMilliseconds}ms (fast!)");

// Compiled query
var getByName = EF.CompileQuery((PerfContext ctx, string name) =>
    ctx.Users.FirstOrDefault(u => u.Name == name));

sw.Restart();
var u = getByName(db, "User1");
sw.Stop();
Console.WriteLine($"Compiled query: {sw.ElapsedMilliseconds}ms");

// Bulk delete
sw.Restart();
await db.Orders.Where(o => o.Price > 100).ExecuteDeleteAsync();
sw.Stop();
Console.WriteLine($"ExecuteDelete: {sw.ElapsedMilliseconds}ms");

public class PerfContext : DbContext
{
    public PerfContext(DbContextOptions<PerfContext> options) : base(options) { }
    public DbSet<User> Users => Set<User>();
    public DbSet<Order> Orders => Set<Order>();
}

public class User
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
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
