// پاسخ پروژهٔ جلسه ۱۲
Console.Write("نام: "); var first = Console.ReadLine()!;
Console.Write("نام خانوادگی: "); var last = Console.ReadLine()!;
Console.Write("سن: "); int age;
while (!int.TryParse(Console.ReadLine(), out age) || age < 18)
    Console.Write("سن معتبر (۱۸+): ");
Console.Write("ایمیل: "); var email = Console.ReadLine()!;
if (!email.Contains('@')) { Console.WriteLine("ایمیل نامعتبر!"); return; }

Console.WriteLine("\n=== خلاصه ===");
Console.WriteLine($"نام: {first} {last,-15}");
Console.WriteLine($"سن: {age,5} سال");
Console.WriteLine($"ایمیل: {email}");
Console.WriteLine("ثبت‌نام موفق ✅");
