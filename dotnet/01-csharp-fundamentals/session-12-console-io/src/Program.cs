// جلسه ۱۲ — ورودی/خروجی کنسول
Console.ForegroundColor = ConsoleColor.Cyan;
Console.WriteLine("=== برنامهٔ نمونه ===");
Console.ResetColor();

// فرمت‌های خروجی
Console.WriteLine($"عدد: {1234.567:N2}");
Console.WriteLine($"درصد: {0.856:P1}");
Console.WriteLine($"هگز: {255:X2}");

// ورودی امن
Console.Write("نام شما: ");
string? name = Console.ReadLine();

Console.Write("سن شما: ");
int age;
while (!int.TryParse(Console.ReadLine(), out age))
    Console.Write("عدد معتبر وارد کنید: ");

Console.ForegroundColor = ConsoleColor.Green;
Console.WriteLine($"سلام {name ?? "کاربر"}، سن شما {age} است.");
Console.ResetColor();

// ReadKey
Console.Write("برای ادامه کلیدی بزنید...");
Console.ReadKey(intercept: true);
