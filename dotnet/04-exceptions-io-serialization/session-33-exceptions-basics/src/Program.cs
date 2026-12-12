// جلسه ۳۳ — Exception مبانی

static int Divide(int a, int b)
{
    if (b == 0) throw new DivideByZeroException("مخرج نمی‌تواند صفر باشد");
    return a / b;
}

// تست‌های مختلف
void Test(string name, Action action)
{
    try { action(); Console.WriteLine($"{name}: OK"); }
    catch (Exception ex) { Console.WriteLine($"{name}: {ex.GetType().Name} — {ex.Message}"); }
}

Test("تقسیم بر صفر", () => Divide(10, 0));
Test("Parse", () => int.Parse("abc"));
Test("Index", () => { var a = new int[3]; Console.WriteLine(a[5]); });
Test("Null", () => { string? s = null; Console.WriteLine(s!.Length); });

// try/catch/finally
Console.WriteLine("\n=== try/catch/finally ===");
try
{
    var x = int.Parse(Console.ReadLine() ?? "abc");
    Console.WriteLine($"Result: {x}");
}
catch (FormatException ex)
{
    Console.WriteLine($"Format error: {ex.Message}");
}
finally
{
    Console.WriteLine("Cleanup always runs");
}

// rethrow with throw;
static void Level2() => throw new InvalidOperationException("deep error");
static void Level1()
{
    try { Level2(); }
    catch { Console.WriteLine("Logging..."); throw; }  // rethrow
}
try { Level1(); }
catch (Exception ex) { Console.WriteLine($"Caught: {ex.Message}"); }
