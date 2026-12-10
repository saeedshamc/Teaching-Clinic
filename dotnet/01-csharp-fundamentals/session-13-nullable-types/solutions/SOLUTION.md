# پاسخ تمرین‌های جلسه ۱۳

## آسان
1. `int? x = null; int y = x ?? 0;`
2. `double? d = 3.14; Console.WriteLine(d.Value);`
3. `bool? flag = true; if(flag.HasValue) ...`

## متوسط
4. `static string? TryGetName(Dictionary<int,string> d, int id) => d.TryGetValue(id, out var n) ? n : null;`
5. `int? x = null; x ??= 42;`

## سخت
```csharp
List<int?> nums = { 1, null, 3, null, 5 };
int sum = nums.Where(n => n.HasValue).Sum(n => n.Value);  // 9
// یا ساده‌تر: nums.Sum(n => n ?? 0)
```
