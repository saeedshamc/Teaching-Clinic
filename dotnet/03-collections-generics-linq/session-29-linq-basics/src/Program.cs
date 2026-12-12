// جلسه ۲۹ — LINQ مبانی
using System.Linq;

var nums = new[] { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };

Console.WriteLine($"Evens: {string.Join(", ", nums.Where(n => n % 2 == 0))}");
Console.WriteLine($"Squares: {string.Join(", ", nums.Select(n => n * n))}");
Console.WriteLine($">5: {nums.Count(n => n > 5)}, Sum={nums.Sum()}, Avg={nums.Average():F1}");
Console.WriteLine($"First>8: {nums.FirstOrDefault(n => n > 8)}");

var students = new List<Student>
{
    new() { Name = "علی", Age = 20, Grade = 18 },
    new() { Name = "سارا", Age = 22, Grade = 19 },
    new() { Name = "رضا", Age = 19, Grade = 15 },
    new() { Name = "مریم", Age = 21, Grade = 20 },
};

Console.WriteLine($"\nAdults: {string.Join(", ", students.Where(s => s.Age >= 20).Select(s => s.Name))}");
Console.WriteLine($"Top: {string.Join(", ", students.OrderByDescending(s => s.Grade).Select(s => $"{s.Name}({s.Grade})"))}");
Console.WriteLine($"Avg grade: {students.Average(s => s.Grade):F1}");
Console.WriteLine($"Any perfect: {students.Any(s => s.Grade == 20)}");

// deferred
var q = nums.Where(n => n > 5);
Console.WriteLine($"\nDeferred — before ToList, q is {q.GetType().Name}");
var materialized = q.ToList();
Console.WriteLine($"After ToList: {string.Join(", ", materialized)}");

public class Student
{
    public string Name { get; set; } = "";
    public int Age { get; set; }
    public int Grade { get; set; }
}
