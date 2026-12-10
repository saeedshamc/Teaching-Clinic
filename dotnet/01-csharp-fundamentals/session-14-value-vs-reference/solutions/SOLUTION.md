# پاسخ تمرین‌های جلسه ۱۴

## آسان
1. `int a=5,b=a; b=10;` → a=5, b=10 (کپی).
2. `var p1=new Person(); var p2=p1; p2.Name="X";` → p1.Name هم "X".
3. `object o=42; Console.WriteLine(o.GetType());` → System.Int32.

## متوسط
4. `static void Inc(ref int x)=>x++; int n=5; Inc(ref n);` → n=6.
5. `struct Point{...}` روی stack کپی می‌شود؛ `class Point{...}` روی heap ارجاع است.

## سخت
```csharp
var sw = Stopwatch.StartNew();
string s = "";
for(int i=0;i<10000;i++) s += "x";
Console.WriteLine($"string: {sw.ElapsedMilliseconds}ms");

sw.Restart();
var sb = new StringBuilder();
for(int i=0;i<10000;i++) sb.Append("x");
Console.WriteLine($"SB: {sw.ElapsedMilliseconds}ms");
// string: ~صدها ms؛ SB: ~چند ms
```
