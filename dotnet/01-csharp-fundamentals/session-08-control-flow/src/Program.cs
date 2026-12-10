// جلسه ۸ — کنترل جریان
int score = 85;

// if/else if
if (score >= 90) Console.WriteLine("عالی");
else if (score >= 70) Console.WriteLine("خوب");
else Console.WriteLine("قبول");

// switch expression
string grade = score switch
{
    >= 90 => "A",
    >= 80 => "B",
    >= 70 => "C",
    _ => "F",
};
Console.WriteLine($"Grade: {grade}");

// pattern matching
object data = 42;
string desc = data switch
{
    int i when i > 0 => $"عدد مثبت {i}",
    int i => $"عدد منفی/صفر {i}",
    string s => $"رشته {s}",
    null => "null",
    _ => "نامشخص",
};
Console.WriteLine(desc);

// ternary
string status = score >= 50 ? "قبول" : "مردود";
Console.WriteLine(status);
