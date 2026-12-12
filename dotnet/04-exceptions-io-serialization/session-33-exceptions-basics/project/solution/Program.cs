// پاسخ پروژهٔ جلسه ۳۳
var history = new List<string>();
Console.WriteLine("ماشین‌حساب — 'exit' برای خروج");

while (true)
{
    Console.Write("> ");
    var input = Console.ReadLine()?.Trim();
    if (string.IsNullOrEmpty(input) || input == "exit") break;

    try
    {
        var parts = input.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        if (parts.Length != 3) throw new FormatException("فرمت: عدد عملگر عدد");

        if (!double.TryParse(parts[0], out var a) || !double.TryParse(parts[2], out var b))
            throw new FormatException("عدد نامعتبر");

        double result = parts[1] switch
        {
            "+" => a + b, "-" => a - b, "*" => a * b,
            "/" => b == 0 ? throw new DivideByZeroException("تقسیم بر صفر") : a / b,
            _ => throw new FormatException($"عملگر نامعتبر: {parts[1]}")
        };

        var entry = $"{input} = {result:F2}";
        history.Add(entry);
        Console.WriteLine(entry);
    }
    catch (Exception ex)
    {
        Console.WriteLine($"❌ {ex.Message}");
        history.Add($"ERROR: {input} → {ex.Message}");
    }
}

Console.WriteLine("\n=== تاریخچه ===");
history.ForEach(Console.WriteLine);
