// جلسه ۴۷ — Record و init

// ۱. positional record
var p1 = new Person("Ali", 30);
var p2 = new Person("Ali", 30);
Console.WriteLine($"p1 == p2: {p1 == p2}");   // true — value equality
Console.WriteLine($"p1: {p1}");                 // Person { Name = Ali, Age = 30 }

// ۲. with expression
var p3 = p1 with { Age = 31 };
Console.WriteLine($"p1.Age={p1.Age}, p3.Age={p3.Age}");
Console.WriteLine($"p1 == p3: {p1 == p3}");

// ۳. record با property
var student = new Student { Name = "سارا", Grade = 18 };
Console.WriteLine($"Student: {student.Name} — {student.Grade}");
var student2 = student with { Grade = 19 };
Console.WriteLine($"After with: {student.Grade} → {student2.Grade}");

// ۴. record struct
var point1 = new PointS(3, 4);
var point2 = new PointS(3, 4);
Console.WriteLine($"Point equal: {point1 == point2}");
Console.WriteLine($"Point: {point1}");

// ۵. record در collection
var people = new List<Person>
{
    new("Ali", 30), new("Reza", 25), new("Sara", 28),
};
var adults = people.Where(p => p.Age >= 28);
Console.WriteLine($"Adults: {string.Join(", ", adults.Select(p => p.Name))}");

// ۶. init property
var config = new Config { Theme = "dark", Language = "fa" };
Console.WriteLine($"Config: {config.Theme}/{config.Language}");

// ۷. nested record
var order = new Order(1, new Customer("علی", "a@b.com"), new[] { new OrderItem("Laptop", 1000) });
Console.WriteLine($"Order: {order.Customer.Name} — {order.Items[0].Name} ({order.Items[0].Price:C})");

public record Person(string Name, int Age);
public record Student { public string Name { get; init; } = ""; public int Grade { get; init; } }
public record struct PointS(int X, int Y);
public record Config { public string Theme { get; init; } = "light"; public string Language { get; init; } = "en"; }
public record Order(int Id, Customer Customer, OrderItem[] Items);
public record Customer(string Name, string Email);
public record OrderItem(string Name, decimal Price);
