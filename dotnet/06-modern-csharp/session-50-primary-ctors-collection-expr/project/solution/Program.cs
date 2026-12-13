// پاسخ پروژهٔ جلسه ۵۰
public record Book(string Title, string Author, decimal Price, bool Available = true);

public class Library(string name, Book[] initialBooks)
{
    public string Name { get; } = name;
    private List<Book> _books = [.. initialBooks];
    public int Count => _books.Count;

    public void AddBook(Book book) => _books.Add(book);
    public Book? Find(string title) => _books.FirstOrDefault(b => b.Title.Contains(title));
    public IEnumerable<Book> Available => _books.Where(b => b.Available);
    public IEnumerable<Book> All => _books;
    public void Remove(string title) => _books.RemoveAll(b => b.Title == title);
    public IEnumerable<Book> Search(string term) =>
        _books.Where(b => b.Title.Contains(term, StringComparison.OrdinalIgnoreCase) ||
                          b.Author.Contains(term, StringComparison.OrdinalIgnoreCase));
}

var lib = new Library("City Library", [
    new("C# in Depth", "John Skeet", 45m),
    new("Clean Code", "Robert Martin", 35m),
    new("Design Patterns", "GoF", 55m),
]);

Console.WriteLine($"Library: {lib.Name} — {lib.Count} books");
Console.WriteLine($"Available: {lib.Available.Count()}");

lib.AddBook(new("Effective C#", "Bill Wagner", 40m));
Console.WriteLine($"After add: {lib.Count} books");

Console.WriteLine("\n=== Search 'C#' ===");
foreach (var b in lib.Search("C#")) Console.WriteLine($"  {b.Title} — {b.Author} ({b.Price:C})");

// with expression برای update
var book = lib.Find("Clean Code");
if (book != null)
{
    var updated = book with { Price = 30m };
    Console.WriteLine($"Price updated: {book.Price:C} → {updated.Price:C}");
}
