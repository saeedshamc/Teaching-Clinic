// پاسخ پروژهٔ جلسه ۱۱
int[] grades = { 85, 42, 91, 67, 78 };

Console.WriteLine($"Max: {grades.Max()}, Min: {grades.Min()}, Avg: {grades.Average():F1}");
Console.WriteLine($"قبول‌شدگان: {grades.Count(g => g >= 50)}");

Array.Sort(grades);
Console.WriteLine($"Sorted: {string.Join(", ", grades)}");
