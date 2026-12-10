// پاسخ پروژهٔ جلسه ۶
static double? Calc(double? a, string? op, double? b)
{
    if (a == null || b == null || op == null) return null;
    return op switch
    {
        "+" => a + b,
        "-" => a - b,
        "*" => a * b,
        "/" when b != 0 => a / b,
        "/" => null,
        _ => null,
    };
}

Console.WriteLine($"نتیجه: {Calc(10, "+", 5)?.ToString() ?? "خطا"}");
Console.WriteLine($"تقسیم بر صفر: {Calc(10, "/", 0)?.ToString() ?? "خطا"}");
Console.WriteLine($"null input: {Calc(null, "+", 5)?.ToString() ?? "خطا"}");
