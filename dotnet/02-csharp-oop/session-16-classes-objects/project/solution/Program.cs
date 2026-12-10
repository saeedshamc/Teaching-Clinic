// پاسخ پروژهٔ جلسه ۱۶
public class Book
{
    public string Title { get; set; } = "";
    public string Author { get; set; } = "";
    public string ISBN { get; set; } = "";
    public bool IsAvailable { get; set; } = true;
}

public class Library
{
    private readonly List<Book> _books = new();
    public void AddBook(Book b) => _books.Add(b);
    public Book? FindByTitle(string title) => _books.FirstOrDefault(b => b.Title.Contains(title));
    public bool Borrow(string title)
    {
        var b = FindByTitle(title);
        if (b == null) return false;
        if (!b.IsAvailable) return false;
        b.IsAvailable = false; return true;
    }
    public void Return(string title) { var b = FindByTitle(title); if (b != null) b.IsAvailable = true; }
    public void Report() => _books.ForEach(b => Console.WriteLine($"{b.Title} — {(b.IsAvailable ? "موجود" : "امانت")}"));
}

var lib = new Library();
lib.AddBook(new Book { Title = "C# در عمل", Author = "X", ISBN = "1" });
lib.AddBook(new Book { Title = "الگوهای طراحی", Author = "Y", ISBN = "2" });
Console.WriteLine($"Borrow: {lib.Borrow("C#")}");
lib.Report();
