// جلسه ۹ — حلقه‌ها
Console.WriteLine("for: ");
for (int i = 1; i <= 5; i++)
    Console.Write($"{i} ");

Console.WriteLine("\nforeach: ");
string[] fruits = { "سیب", "موز", "پرتقال" };
foreach (var f in fruits)
    Console.Write($"{f} ");

Console.WriteLine("\nwhile: ");
int n = 1;
while (n <= 3) { Console.Write($"{n} "); n++; }

Console.WriteLine("\ndo-while: ");
int m = 10;
do { Console.Write($"{m} "); m--; } while (m > 7);

Console.WriteLine("\nbreak/continue: ");
for (int i = 0; i < 10; i++)
{
    if (i == 8) break;
    if (i % 2 == 0) continue;
    Console.Write($"{i} ");
}
