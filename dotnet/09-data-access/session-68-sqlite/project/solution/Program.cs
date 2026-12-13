// پاسخ پروژهٔ جلسه ۶۸ — Notes App با SQLite
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

var dbPath = Path.Combine(Path.GetTempPath(), "notes.db");
if (File.Exists(dbPath)) File.Delete(dbPath);

var options = new DbContextOptionsBuilder<NotesContext>()
    .UseSqlite($"Data Source={dbPath}")
    .Options;

await using var db = new NotesContext(options);
await db.Database.EnsureCreatedAsync();

// Add notes
var notes = new[]
{
    new Note { Title = "Shopping", Content = "Buy milk, bread, eggs" },
    new Note { Title = "Meeting", Content = "Team sync at 10am" },
    new Note { Title = "Ideas", Content = "New feature ideas..." }
};
db.Notes.AddRange(notes);
await db.SaveChangesAsync();

// Search
var search = await db.Notes.Where(n => n.Title.Contains("Meeting")).ToListAsync();
Console.WriteLine($"Search 'Meeting': {search.Count} result(s)");

// Export to JSON
var all = await db.Notes.ToListAsync();
var json = JsonSerializer.Serialize(all, new JsonSerializerOptions { WriteIndented = true });
await File.WriteAllTextAsync("notes.json", json);
Console.WriteLine($"Exported {all.Count} notes to notes.json");

public class NotesContext : DbContext
{
    public NotesContext(DbContextOptions<NotesContext> options) : base(options) { }
    public DbSet<Note> Notes => Set<Note>();
}

public class Note
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Content { get; set; } = "";
    public DateTime CreatedAt { get; set; } = DateTime.Now;
}
