// جلسه ۶ — عملگرها
int a = 10, b = 3;
Console.WriteLine($"a+b={a+b}, a-b={a-b}, a*b={a*b}");
Console.WriteLine($"a/b={a/b} (int), a/(double)b={a/(double)b}");
Console.WriteLine($"a%b={a%b}");

// null-coalescing و null-conditional
string? name = null;
string display = name ?? "مهمان";
int? age = null;
int realAge = age ?? 18;
int len = name?.Length ?? 0;

Console.WriteLine($"display={display}, realAge={realAge}, len={len}");

// is / as
object obj = "hello";
if (obj is string s) Console.WriteLine($"is-string: {s}");
string? asStr = obj as string;
Console.WriteLine($"as: {asStr}");

// ternary
int max = a > b ? a : b;
Console.WriteLine($"max={max}");
