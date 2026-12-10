# پاسخ تمرین‌های جلسه ۵

## آسان
1. `int a=10; double b=1.5; decimal c=9.99m; bool d=true; char e='X';`
2. `var s="hi"` → string؛ `var n=5` → int؛ `var f=1.2` → double.
3. `Parse` → 42؛ `TryParse("abc")` → false و `x=0`.

## متوسط
4. `decimal a=10.5m, b=20.25m; Console.WriteLine($"{a+b:N2}")` → `30.75`
5. `var` نوع را از مقدار می‌گیرد ولی متغیر قابل تغییر است؛ `const` مقدار ثابت compile-time است و فقط literal می‌گیرد.

## سخت
```csharp
int number;
while (true)
{
    Console.Write("عدد: ");
    if (int.TryParse(Console.ReadLine(), out number)) break;
    Console.WriteLine("نامعتبر!");
}
Console.WriteLine($"عدد شما: {number}");
```
