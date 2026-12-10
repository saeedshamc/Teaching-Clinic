// پاسخ پروژهٔ جلسه ۲
Console.Write("عدد اول: ");
double a = double.Parse(Console.ReadLine()!);
Console.Write("عملگر (+,-,*,/): ");
string op = Console.ReadLine()!;
Console.Write("عدد دوم: ");
double b = double.Parse(Console.ReadLine()!);

double result = op switch
{
    "+" => a + b,
    "-" => a - b,
    "*" => a * b,
    "/" => a / b,
    _ => double.NaN,
};

Console.WriteLine($"نتیجه: {result}");
