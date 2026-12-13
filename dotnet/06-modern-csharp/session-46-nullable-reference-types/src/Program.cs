// جلسه ۴۶ — Nullable Reference Types
#nullable enable

// ۱. basic NRT
string name = "Ali";
string? maybeNull = null;

Console.WriteLine($"name: {name}");
Console.WriteLine($"maybeNull: {maybeNull ?? "null"}");

// ۲. null check
if (maybeNull != null)
    Console.WriteLine(maybeNull.Length);

// ۳. ?. و ??
Console.WriteLine($"Length: {maybeNull?.Length ?? 0}");

// ۴. ??=
string? lazyName = null;
lazyName ??= "Default Name";
Console.WriteLine($"lazyName: {lazyName}");

// ۵. کلاس با NRT
var person = new Person { Name = "سارا", Nickname = null };
Console.WriteLine($"Person: {person.Name}, Nick: {person.Nickname ?? "none"}");

// ۶. Dictionary با nullable value
var dict = new Dictionary<string, string?> { ["a"] = "value", ["b"] = null };
Console.WriteLine($"dict[b]: {dict["b"] ?? "null"}");

// ۷. LINQ با nullable
var names = new List<string?> { "Ali", null, "Reza", null, "Sara" };
var validNames = names.Where(n => n != null).ToList();
Console.WriteLine($"Valid names: {string.Join(", ", validNames)}");

// ۸. OfType برای non-nullable
var nonNull = names.OfType<string>().ToList();
Console.WriteLine($"Non-null: {string.Join(", ", nonNull)}");

public class Person
{
    public required string Name { get; set; }
    public string? Nickname { get; set; }
    public string Address { get; set; } = "";
}
