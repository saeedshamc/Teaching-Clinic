// جلسه ۴۸ — Pattern Matching

object[] items = { "hello", 42, 3.14, null, new Person("Ali", 30), new Person("Reza", 17) };

foreach (var item in items)
{
    var desc = item switch
    {
        string s => $"String: {s}",
        int i when i > 0 => $"Positive int: {i}",
        int i => $"Non-positive int: {i}",
        double d => $"Double: {d:F2}",
        Person p when p.Age >= 18 => $"Adult: {p.Name}",
        Person p => $"Minor: {p.Name}",
        null => "Null",
        _ => "Unknown"
    };
    Console.WriteLine(desc);
}

// Property pattern
Console.WriteLine("\n=== Property patterns ===");
var p1 = new Person("Ali", 30);
var p2 = new Person("Reza", 17);
var p3 = new Person("Dr Smith", 45);

Console.WriteLine($"Is adult: {p1 is { Age: >= 18 }}");
Console.WriteLine($"Is minor: {p2 is { Age: < 18 }}");
Console.WriteLine($"Is doctor: {p3.Name.StartsWith("Dr")}");

// Relational pattern
Console.WriteLine("\n=== Relational ===");
int score = 75;
var grade = score switch
{
    < 50 => "Fail",
    < 70 => "Pass",
    < 90 => "Good",
    _ => "Excellent"
};
Console.WriteLine($"Score {score}: {grade}");

// Logical pattern
Console.WriteLine("\n=== Logical ===");
int n = 42;
Console.WriteLine($"42 is special: {n is 42 or 100}");
Console.WriteLine($"42 in range: {n is >= 10 and <= 50}");

// List pattern
Console.WriteLine("\n=== List pattern ===");
int[] arr = { 1, 2, 3, 4, 5 };
Console.WriteLine($"Starts with 1: {arr is [1, ..]}");
Console.WriteLine($"Ends with 5: {arr is [.., 5]}");
Console.WriteLine($"Has 3 elements: {arr is [_, _, _]}");

public record Person(string Name, int Age);
