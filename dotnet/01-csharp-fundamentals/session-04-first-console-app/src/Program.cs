// جلسه ۴ — Program.cs با top-level statements
// همهٔ فایل‌های .cs این پوشه با هم کامپایل می‌شوند

using MyApp.Services;   // فایل‌های دیگر پروژه هم در دسترس‌اند

Console.WriteLine("=== برنامهٔ نمونه ===");
var greeter = new Greeter("کاربر");
Console.WriteLine(greeter.Greet());
Console.WriteLine($"تاریخ: {DateTime.Now:yyyy-MM-dd}");
