// جلسه ۷ — String و StringBuilder

string name = "سارا";
int age = 30;
Console.WriteLine($"{name} — {age} سال");

// متدها
string text = "  Hello World  ";
Console.WriteLine($"Trim: '{text.Trim()}'");
Console.WriteLine($"Upper: {text.Trim().ToUpper()}");
Console.WriteLine($"Split: {string.Join("|", text.Trim().Split(' '))}");

// StringBuilder در حلقه
var sb = new StringBuilder();
for (int i = 1; i <= 5; i++)
    sb.Append(i).Append(" ");
Console.WriteLine($"SB: {sb}");

// Join
string[] tags = { "csharp", "dotnet", "web" };
Console.WriteLine($"Tags: {string.Join(", ", tags)}");
