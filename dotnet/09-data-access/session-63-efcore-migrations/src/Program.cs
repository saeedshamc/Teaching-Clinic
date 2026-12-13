// جلسه ۶۳ — EF Core Migrations (مروری)
using Microsoft.EntityFrameworkCore;

Console.WriteLine("=== EF Core Migrations ===");
Console.WriteLine("Commands:");
Console.WriteLine("  dotnet ef migrations add InitialCreate");
Console.WriteLine("  dotnet ef database update");
Console.WriteLine("  dotnet ef migrations remove");
Console.WriteLine("  dotnet ef migrations script");
Console.WriteLine("  dotnet ef migrations list");

// Demo با InMemory — migrations واقعی نیاز به SQLite file دارند
var options = new DbContextOptionsBuilder<BlogContext>()
    .UseInMemoryDatabase("blog")
    .Options;

await using var db = new BlogContext(options);
await db.Database.EnsureCreatedAsync();

var post = new Post { Title = "Migration Demo", Content = "..." };
db.Posts.Add(post);
await db.SaveChangesAsync();
Console.WriteLine($"\nPost created: {post.Title} (Id: {post.Id})");
Console.WriteLine("\nدر production: await db.Database.MigrateAsync();");

public class BlogContext : DbContext
{
    public BlogContext(DbContextOptions<BlogContext> options) : base(options) { }
    public DbSet<Post> Posts => Set<Post>();
}

public class Post
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Content { get; set; } = "";
}
