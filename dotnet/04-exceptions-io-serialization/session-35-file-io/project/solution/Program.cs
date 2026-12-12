// پاسخ پروژهٔ جلسه ۳۵
using System.Text.Json;

public class Note
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Content { get; set; } = "";
    public DateTime CreatedAt { get; set; } = DateTime.Now;
}

public class NoteService
{
    private readonly string _path;
    private List<Note> _notes;

    public NoteService(string path)
    {
        _path = path;
        _notes = File.Exists(path)
            ? JsonSerializer.Deserialize<List<Note>>(File.ReadAllText(path)) ?? new()
            : new();
    }

    public void Add(string title, string content)
    {
        _notes.Add(new Note { Id = _notes.Count + 1, Title = title, Content = content });
        Save();
    }
    public Note? Get(int id) => _notes.FirstOrDefault(n => n.Id == id);
    public IEnumerable<Note> Search(string term) => _notes.Where(n => n.Title.Contains(term) || n.Content.Contains(term));
    public void Delete(int id) { _notes.RemoveAll(n => n.Id == id); Save(); }
    public void Save() => File.WriteAllText(_path, JsonSerializer.Serialize(_notes, new JsonSerializerOptions { WriteIndented = true }));
}

var svc = new NoteService(Path.Combine(Path.GetTempPath(), "notes.json"));
svc.Add("خرید", "شیر و نان بخر");
svc.Add("جلسه", "جلسه با تیم ساعت ۱۰");
svc.Add("یادآوری", "پرداخت قبض برق");
Console.WriteLine("=== همه یادداشت‌ها ===");
foreach (var n in svc.Search("")) Console.WriteLine($"[{n.Id}] {n.Title}: {n.Content}");
Console.WriteLine("\n=== جستجوی 'خرید' ===");
foreach (var n in svc.Search("خرید")) Console.WriteLine($"[{n.Id}] {n.Title}");
