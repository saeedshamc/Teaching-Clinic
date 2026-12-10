# پاسخ تمرین‌های جلسه ۹

## آسان
1. `for (int i=1; i<=10; i++) Console.WriteLine(i);`
2. `foreach (var c in colors) Console.WriteLine(c);`
3. `int i=10; while(i>=1){Console.WriteLine(i); i--;}`

## متوسط
4. `for(i=1..5) for(j=1..5) Console.Write($"{i*j,4}"); Console.WriteLine();`
5. `if(i==7) break; if(i%2==0) continue;`

## سخت
```csharp
int tries = 0; string? input;
do {
    Console.Write("دستور (خروج برای پایان): ");
    input = Console.ReadLine();
    tries++;
} while (input != "خروج");
Console.WriteLine($"تعداد تلاش‌ها: {tries}");
```
