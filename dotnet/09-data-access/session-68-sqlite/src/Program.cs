// جلسه ۶۸ — SQLite با EF Core
using Microsoft.EntityFrameworkCore;

Console.WriteLine("=== SQLite Setup ===");
Console.WriteLine("var options = new DbContextOptionsBuilder<AppDbContext>()");
Console.WriteLine("    .UseSqlite(\"Data Source=app.db\")");
Console.WriteLine("    .Options;");

// Demo با SQLite file
var dbPath = Path.Combine(Path.GetTempPath(), "test.db");
if (File.Exists(dbPath)) File.Delete(dbPath);

var options = new DbContextOptionsBuilder<NoteContext>()
    .UseSqlite($"Data Source={dbPath}")
    .Options;

await using var db = new NoteContext(options);
await db.Database.EnsureCreatedAsync();

// CRUD
var note1 = new Note { Title = "Shopping", Content = "Buy milk" };
var note2 = new Note { Title = "Meeting", Content = "Team sync at 10am" };
db.Notes.AddRange(note1, note2);
await db.SaveChangesAsync();

Console.WriteLine($"Created {db.Notes.Local.Count} notes");

var notes = await db.Notes.OrderBy(n => n.Title).ToListAsync();
foreach (var n in notes)
    Console.WriteLine($"  {n.Title}: {n.Content}");

// Update
note1.Content = "Buy milk and bread";
await db.SaveChangesAsync();

// Delete
var toDelete = await db.Notes.FirstAsync(n => n.Title == "Meeting");
db.Notes.Remove(toDelete);
await db.SaveChangesAsync();

Console.WriteLine($"\nFinal count: {await db.Notes.CountAsync()}");
Console.WriteLine($"DB file: {dbPath}");

public class NoteContext : DbContext
{
    public NoteContext(DbContextOptions<NoteContext> options) : base(options) { }
    public DbSet<Note> Notes => Set<Note>();
}

public class Note
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Content { get; set; } = "";
    public DateTime CreatedAt { get; set; } = DateTime.Now;
}
