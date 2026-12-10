# پاسخ تمرین‌های جلسه ۱۰

## آسان
1. `static int Add(int a,int b)=>a+b; static double Add(double a,double b)=>a+b;`
2. `static bool TryParse(string s, out int v) => int.TryParse(s, out v);`
3. `static void Greet(string name, string msg="سلام") => Console.WriteLine($"{msg} {name}");`

## متوسط
4. `static double Avg(params double[] nums) => nums.Average();`
5. `static (int,int) MinMax(int[] arr) => (arr.Min(), arr.Max()); var (mn,mx)=MinMax(arr);`

## سخت
```csharp
static long Factorial(int n, Dictionary<int,long>? memo = null)
{
    memo ??= new();
    if (n <= 1) return 1;
    if (memo.TryGetValue(n, out var v)) return v;
    return memo[n] = n * Factorial(n - 1, memo);
}
```
