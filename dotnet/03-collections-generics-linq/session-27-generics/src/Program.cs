// جلسه ۲۷ — Generics

// Generic class
var intBox = new Box<int>(42);
var strBox = new Box<string>("سلام");
Console.WriteLine($"intBox={intBox.Value}, strBox={strBox.Value}");

// Generic method
Console.WriteLine($"Max(3,7)={Max(3,7)}");
Console.WriteLine($"Max(apple,banana)={Max("apple","banana")}");

// Generic repository
var repo = new MemoryRepository<Person>();
repo.Add(new Person { Id = 1, Name = "علی" });
repo.Add(new Person { Id = 2, Name = "سارا" });
Console.WriteLine($"Found: {repo.Get(2)?.Name}");
Console.WriteLine($"All: {string.Join(", ", repo.All().Select(p => p.Name))}");

// Generic constraint — new()
var creator = new Creator<Widget>();
Console.WriteLine($"Created: {creator.Create().Name}");

static T Max<T>(T a, T b) where T : IComparable<T> => a.CompareTo(b) > 0 ? a : b;

public class Box<T>
{
    private T _value;
    public Box(T value) => _value = value;
    public T Value { get => _value; set => _value = value; }
}

public class Person : IHasId
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
}

public interface IRepository<T> where T : class
{
    void Add(T entity);
    T? Get(int id);
    IEnumerable<T> All();
}

public class MemoryRepository<T> : IRepository<T> where T : class, IHasId
{
    private readonly Dictionary<int, T> _items = new();
    public void Add(T entity) => _items[entity.Id] = entity;
    public T? Get(int id) => _items.TryGetValue(id, out var e) ? e : null;
    public IEnumerable<T> All() => _items.Values;
}

public interface IHasId { int Id { get; } }
public class Widget { public string Name { get; set; } = "Widget"; }
public class Creator<T> where T : new() { public T Create() => new(); }
