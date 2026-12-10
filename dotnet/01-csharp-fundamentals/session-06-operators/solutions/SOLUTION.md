# پاسخ تمرین‌های جلسه ۶

## آسان
1. `7/2=3` (int) در برابر `7/2.0=3.5` (double).
2. `string name = maybeNull ?? "default";`
3. `int len = maybeNull?.Length ?? 0;`

## متوسط
4. `if (obj is string s) ... else if (obj is int i) ...`
5. `const int Read=1, Write=2, Exec=4; int perms = Read|Write; bool canWrite = (perms & Write) != 0;`

## سخت
```csharp
int? score = null;
if (score == null)
{
    Console.Write("نمره: ");
    score = int.Parse(Console.ReadLine()!);
}
Console.WriteLine($"نمره: {score.Value}");
// یا: int s = score ?? int.Parse(Console.ReadLine()!);
```
