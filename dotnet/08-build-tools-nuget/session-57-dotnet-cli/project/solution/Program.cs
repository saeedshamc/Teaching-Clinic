// پاسخ پروژهٔ جلسه ۵۷ — ساختار solution
Console.WriteLine("=== Solution Structure ===");
Console.WriteLine("MySolution/");
Console.WriteLine("  src/");
Console.WriteLine("    MyApp/ (console)");
Console.WriteLine("    MyLib/ (classlib)");
Console.WriteLine("  tests/");
Console.WriteLine("    MyApp.Tests/ (xunit)");
Console.WriteLine("");
Console.WriteLine("Commands:");
Console.WriteLine("dotnet new sln -n MySolution");
Console.WriteLine("dotnet new console -n MyApp -o src/MyApp");
Console.WriteLine("dotnet new classlib -n MyLib -o src/MyLib");
Console.WriteLine("dotnet new xunit -n MyApp.Tests -o tests/MyApp.Tests");
Console.WriteLine("dotnet sln add src/MyApp src/MyLib tests/MyApp.Tests");
Console.WriteLine("dotnet add src/MyApp reference src/MyLib");
