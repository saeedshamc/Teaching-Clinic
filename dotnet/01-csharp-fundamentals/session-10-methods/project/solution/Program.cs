// پاسخ پروژهٔ جلسه ۱۰ — Program.cs
Console.WriteLine($"Add: {MathLib.Add(5, 3)}");
Console.WriteLine($"Divide by zero: {MathLib.Divide(5, 0)?.ToString() ?? "null"}");
Console.WriteLine($"IsPrime(17): {MathLib.IsPrime(17)}");
Console.WriteLine($"Fib(10): {MathLib.Fibonacci(10)}");
