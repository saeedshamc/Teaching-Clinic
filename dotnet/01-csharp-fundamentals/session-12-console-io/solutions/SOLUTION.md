# پاسخ تمرین‌های جلسه ۱۲

## آسان
1. `Console.ForegroundColor=Green; Console.WriteLine($"سلام {name}"); ResetColor();`
2. `Console.WriteLine($"جمع: {(a+b):N0}");`
3. `Console.Write("..."); Console.ReadKey(true);`

## متوسط
4. `while(true){ Console.WriteLine("WASD"); var k=Console.ReadKey(true).KeyChar; if(k=='q')break; }`
5. `Console.WriteLine($"قیمت: {price:N2} — مالیات: {tax:P0}");`

## سخت
```csharp
static int ReadInt(string prompt)
{
    while(true){
        Console.Write(prompt);
        if(int.TryParse(Console.ReadLine(), out int n)) return n;
        Console.WriteLine("نامعتبر!");
    }
}
int age=ReadInt("سن: "), height=ReadInt("قد: "), weight=ReadInt("وزن: ");
```
