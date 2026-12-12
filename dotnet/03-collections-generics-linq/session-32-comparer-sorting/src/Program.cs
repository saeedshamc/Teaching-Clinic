// جلسه ۳۲ — Comparer و Sorting
using System.Linq;

var people = new List<Person>
{
    new() { Name = "سارا", Age = 25 }, new() { Name = "علی", Age = 30 },
    new() { Name = "رضا", Age = 22 }, new() { Name = "مریم", Age = 28 },
};

// ۱. IComparable — ذاتی (Age)
var byAge = new List<Person>(people);
byAge.Sort();
Console.WriteLine("=== By Age (IComparable) ===");
byAge.ForEach(p => Console.WriteLine($"{p.Name}: {p.Age}"));

// ۲. IComparer — خارجی (Name)
var byName = new List<Person>(people);
byName.Sort(new PersonByNameComparer());
Console.WriteLine("\n=== By Name (IComparer) ===");
byName.ForEach(p => Console.WriteLine($"{p.Name}: {p.Age}"));

// ۳. Comparison<T> — lambda
var byNameDesc = new List<Person>(people);
byNameDesc.Sort((a, b) => string.Compare(b.Name, a.Name));
Console.WriteLine("\n=== By Name Desc (Comparison) ===");
byNameDesc.ForEach(p => Console.WriteLine(p.Name));

// ۴. LINQ OrderBy + ThenBy
Console.WriteLine("\n=== LINQ OrderBy Age ThenBy Name ===");
foreach (var p in people.OrderBy(p => p.Age).ThenBy(p => p.Name))
    Console.WriteLine($"{p.Age}: {p.Name}");

// ۵. SortedList با comparer
var dict = new SortedList<string, int>(StringComparer.OrdinalIgnoreCase)
{
    ["Banana"] = 2, ["apple"] = 1, ["Cherry"] = 3
};
Console.WriteLine($"\nSortedList keys: {string.Join(", ", dict.Keys)}");

// ۶. Complex comparer — Product by Category then Price
var products = new List<Product>
{
    new() { Name = "Laptop", Category = "Electronics", Price = 1000 },
    new() { Name = "Bread", Category = "Food", Price = 2 },
    new() { Name = "Mouse", Category = "Electronics", Price = 25 },
};
products.Sort(new ProductComparer());
Console.WriteLine("\n=== Products sorted ===");
products.ForEach(p => Console.WriteLine($"{p.Category}/{p.Name}: {p.Price:C}"));

public class Person : IComparable<Person>
{
    public string Name { get; set; } = "";
    public int Age { get; set; }
    public int CompareTo(Person? other) => other == null ? 1 : Age.CompareTo(other.Age);
}

public class PersonByNameComparer : IComparer<Person>
{
    public static readonly PersonByNameComparer Instance = new();
    public int Compare(Person? x, Person? y) => string.Compare(x?.Name, y?.Name, StringComparison.OrdinalIgnoreCase);
}

public class Product
{
    public string Name { get; set; } = "";
    public string Category { get; set; } = "";
    public decimal Price { get; set; }
}

public class ProductComparer : IComparer<Product>
{
    public int Compare(Product? x, Product? y)
    {
        if (x == null || y == null) return 0;
        int cat = string.Compare(x.Category, y.Category, StringComparison.OrdinalIgnoreCase);
        return cat != 0 ? cat : x.Price.CompareTo(y.Price);
    }
}
