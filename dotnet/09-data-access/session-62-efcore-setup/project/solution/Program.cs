// پاسخ پروژهٔ جلسه ۶۲ — Blog با EF Core
using Microsoft.EntityFrameworkCore;

var options = new DbContextOptionsBuilder<BlogContext>()
    .UseInMemoryDatabase("blog")
    .Options;

await using var db = new BlogContext(options);

// Create post with comments
var post = new Post { Title = "Hello EF Core", Content = "..." };
post.Comments.Add(new Comment { Text = "Great!" });
post.Comments.Add(new Comment { Text = "Thanks" });
db.Posts.Add(post);
await db.SaveChangesAsync();

// Query with include
var posts = await db.Posts.Include(p => p.Comments).ToListAsync();
foreach (var p in posts)
    Console.WriteLine($"{p.Title}: {p.Comments.Count} comments");

public class BlogContext : DbContext
{
    public BlogContext(DbContextOptions<BlogContext> options) : base(options) { }
    public DbSet<Post> Posts => Set<Post>();
    public DbSet<Comment> Comments => Set<Comment>();
}

public class Post
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Content { get; set; } = "";
    public List<Comment> Comments { get; set; } = new();
}

public class Comment
{
    public int Id { get; set; }
    public string Text { get; set; } = "";
    public int PostId { get; set; }
    public Post Post { get; set; } = null!;
}
