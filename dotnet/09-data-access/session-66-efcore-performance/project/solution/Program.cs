// پاسخ پروژهٔ جلسه ۶۶ — Performance Optimization
using Microsoft.EntityFrameworkCore;
using System.Diagnostics;

var options = new DbContextOptionsBuilder<PerfContext>()
    .UseInMemoryDatabase("perf")
    .Options;

await using var db = new PerfContext(options);
await db.Database.EnsureCreatedAsync();

// Benchmark: tracked vs no-tracking
var sw = Stopwatch.StartNew();
var tracked = await db.Users.ToListAsync();
sw.Stop();
Console.WriteLine($"Tracked: {sw.ElapsedMilliseconds}ms");

sw.Restart();
var untracked = await db.Users.AsNoTracking().ToListAsync();
sw.Stop();
Console.WriteLine($"NoTracking: {sw.ElapsedMilliseconds}ms");

// Bulk update
sw.Restart();
await db.Users.ExecuteUpdateAsync(s => s.SetProperty(u => u.IsActive, true));
sw.Stop();
Console.WriteLine($"ExecuteUpdate: {sw.ElapsedMilliseconds}ms");

public class PerfContext : DbContext
{
    public PerfContext(DbContextOptions<PerfContext> options) : base(options) { }
    public DbSet<User> Users => Set<User>();
}

public class User
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public bool IsActive { get; set; }
}
