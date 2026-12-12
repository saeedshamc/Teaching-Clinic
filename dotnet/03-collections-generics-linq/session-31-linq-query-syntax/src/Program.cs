// جلسه ۳۱ — LINQ Query Syntax
using System.Linq;

var students = new[]
{
    new { Name = "علی", Grade = 18, Age = 20 },
    new { Name = "سارا", Grade = 19, Age = 22 },
    new { Name = "رضا", Grade = 15, Age = 19 },
    new { Name = "مریم", Grade = 20, Age = 21 },
};

// ۱. ساده
var adults = from s in students
             where s.Age >= 20
             select s.Name;
Console.WriteLine($"Adults: {string.Join(", ", adults)}");

// ۲. join + where + orderby
var enrollments = new[]
{
    new { Student = "علی", Course = "Math", Score = 18 },
    new { Student = "علی", Course = "Physics", Score = 15 },
    new { Student = "سارا", Course = "Math", Score = 19 },
};

var topMath = from e in enrollments
              where e.Course == "Math" && e.Score >= 18
              orderby e.Score descending
              select new { e.Student, e.Score };
Console.WriteLine($"\nTop Math: {string.Join(", ", topMath.Select(x => $"{x.Student}:{x.Score}"))}");

// ۳. group by
var byGrade = from s in students
              group s by s.Grade / 5 * 5 into g   // گروه‌بندی بر اساس بازهٔ ۵ نمره
              select new { Range = g.Key, Count = g.Count(), Avg = g.Average(x => x.Grade) };
Console.WriteLine("\n=== Grade Groups ===");
foreach (var g in byGrade) Console.WriteLine($"{g.Range}s: {g.Count} نفر — میانگین {g.Avg:F1}");

// ۴. let
var squares = from s in students
              let doubleGrade = s.Grade * 2
              where doubleGrade >= 36
              select new { s.Name, doubleGrade };
Console.WriteLine($"\nDouble grade >=36: {string.Join(", ", squares.Select(x => $"{x.Name}({x.doubleGrade})"))}");
