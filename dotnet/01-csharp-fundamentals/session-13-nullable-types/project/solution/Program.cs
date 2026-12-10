// پاسخ پروژهٔ جلسه ۱۳
List<(string Name, int? Grade)> students = new()
{
    ("سارا", 90), ("علی", null), ("مریم", 85), ("رضا", null), ("کیان", 78),
};

var present = students.Where(s => s.Grade.HasValue).ToList();
var absent = students.Where(s => !s.Grade.HasValue).Select(s => s.Name).ToList();

Console.WriteLine($"حاضرین: {present.Count} — میانگین: {present.Average(s => s.Grade!.Value):F1}");
Console.WriteLine($"غایبین: {string.Join(", ", absent)}");

if (present.Count == 0) Console.WriteLine("همه غایب بودند!");
