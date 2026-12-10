// جلسه ۱۷ — Constructor و Property

var p1 = new Person("سارا", 25);
var p2 = new Person("علی");          // chaining → age=0
var p3 = new Person();               // chaining → "ناشناس", 0

Console.WriteLine($"{p1.Name} ({p1.Age}) — FullName: {p1.FullName}");
Console.WriteLine($"{p2.Name} ({p2.Age})");
Console.WriteLine($"{p3.Name} ({p3.Age})");

// init-only
var config = new Config { Name = "Production", Timeout = 30 };
Console.WriteLine($"{config.Name}:{config.Timeout}s");

public class Person
{
    public string FirstName { get; }
    public string LastName { get; }

    public Person(string name, int age)
    {
        FirstName = name.Split(' ')[0];
        LastName = name.Split(' ').Length > 1 ? name.Split(' ')[1] : "";
        Age = age;
    }

    public Person(string name) : this(name, 0) { }
    public Person() : this("ناشناس", 0) { }

    public int Age { get; private set; }
    public string FullName => $"{FirstName} {LastName}".Trim();
    public string Name { get => FullName; }
}

public class Config
{
    public required string Name { get; init; }
    public int Timeout { get; init; }
}
