// پاسخ پروژهٔ جلسه ۴۹ — top-level Program.cs
Console.WriteLine("=== Modern Console App ===");

// Feature 1: Calculator
var calc = new Calculator();
Console.WriteLine($"10 + 5 = {calc.Add(10, 5)}");
Console.WriteLine($"10 * 5 = {calc.Multiply(10, 5)}");

// Feature 2: Notes
var notes = new NoteManager();
notes.Add("خرید", "شیر و نان");
notes.Add("جلسه", "با تیم");
Console.WriteLine($"Notes: {notes.Count}");
foreach (var n in notes.All()) Console.WriteLine($"  [{n.Id}] {n.Title}");

// Feature 3: Todo
var todos = new TodoList();
todos.Add("Task 1", Priority.High);
todos.Add("Task 2", Priority.Low);
todos.Complete(1);
Console.WriteLine($"Pending: {todos.Pending().Count()}");

// local function
static void PrintSeparator() => Console.WriteLine(new string('-', 30));

PrintSeparator();
Console.WriteLine("Done!");
return 0;

// Types at bottom — file-scoped namespace alternative
public record Note(int Id, string Title, string Content);
public enum Priority { Low, Medium, High }

public class Calculator
{
    public int Add(int a, int b) => a + b;
    public int Multiply(int a, int b) => a * b;
    public int Subtract(int a, int b) => a - b;
    public double Divide(int a, int b) => b == 0 ? throw new DivideByZeroException() : (double)a / b;
}

public class NoteManager
{
    private readonly List<Note> _notes = new();
    private int _nextId = 1;
    public int Count => _notes.Count;
    public void Add(string title, string content) => _notes.Add(new Note(_nextId++, title, content));
    public IEnumerable<Note> All() => _notes;
}

public class TodoList
{
    private readonly List<(int Id, string Title, Priority Priority, bool Done)> _items = new();
    private int _nextId = 1;
    public void Add(string title, Priority p) => _items.Add((_nextId++, title, p, false));
    public void Complete(int id) { var i = _items.FindIndex(x => x.Id == id); if (i >= 0) _items[i] = _items[i] with { Done = true }; }
    public IEnumerable<(int Id, string Title, Priority Priority, bool Done)> Pending() => _items.Where(x => !x.Done);
}
