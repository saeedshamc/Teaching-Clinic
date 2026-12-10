# پاسخ تمرین‌های جلسه ۱۱

## آسان
1. `var rng=new Random(); int[] a=Enumerable.Range(0,10).Select(_=>rng.Next(100)).ToArray();`
2. `Array.Sort(a);`
3. `int sum=0; foreach(var n in a) sum+=n;`

## متوسط
4. `for(i=0;i<3;i++) Console.WriteLine(grid[i,i]);`
5. `var evens = Array.FindAll(a, n => n % 2 == 0);`

## سخت
```csharp
int[][] grades = { new[]{90,85,92}, new[]{78,88}, new[]{95,91,89,87} };
foreach(var g in grades)
    Console.WriteLine($"میانگین: {g.Average():F1}");
```
