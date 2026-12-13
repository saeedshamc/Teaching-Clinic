// پاسخ پروژهٔ جلسه ۵۳
public class LegacyStore
{
    private readonly System.Collections.ArrayList _items = new();
    private readonly System.Collections.Hashtable _index = new();

    public void Add(string id, object data)
    {
        _items.Add(data);
        _index[id] = data;
    }

    public object? Get(string id) => _index[id];
    public int Count => _items.Count;
    public void Remove(string id) { _index.Remove(id); }
}

public class ModernStore<T>
{
    private readonly List<T> _items = new();
    private readonly Dictionary<string, T> _index = new();

    public void Add(string id, T data)
    {
        _items.Add(data);
        _index[id] = data;
    }

    public T? Get(string id) => _index.TryGetValue(id, out var v) ? v : default;
    public int Count => _items.Count;
    public void Remove(string id) => _index.Remove(id);
}

var legacy = new LegacyStore();
legacy.Add("1", new { Name = "Ali", Age = 30 });
legacy.Add("2", new { Name = "Reza", Age = 25 });
Console.WriteLine($"Legacy store: {legacy.Count} items");

var modern = new ModernStore<Person>();
modern.Add("1", new Person("Ali", 30));
modern.Add("2", new Person("Reza", 25));
Console.WriteLine($"Modern store: {modern.Count} items");

public record Person(string Name, int Age);
