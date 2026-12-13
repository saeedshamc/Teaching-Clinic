# پاسخ تمرین‌های جلسه ۴۶

## آسان
1. `string? s=null; string safe=s??"default";`
2. `Console.WriteLine(s?.Length ?? 0);`
3. `public required string Name{get;set;}`

## متوسط
4. `var d=new Dictionary<string,string?>{["a"]=null};`
5. `names.OfType<string>().ToList()` — null حذف می‌شود

## سخت
`#nullable enable` در csproj یا بالای فایل — warningها را با `?`، `!` یا null check رفع کنید.
