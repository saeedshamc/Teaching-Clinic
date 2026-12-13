# پاسخ تمرین‌های جلسه ۴۹

## آسان
1. `Console.WriteLine("hi"); static int Add(int a,int b)=>a+b;`
2. `await Task.Delay(100); Console.WriteLine("done");`
3. `namespace MyApp; public class Foo{}`

## متوسط
4. `global using System;` در یک فایل — همه‌جا در دسترس
5. top-level statements قبل از `public record Person(...)`

## سخت
```csharp
// GlobalUsings.cs
global using System;
global using System.Collections.Generic;
// Models/Person.cs
namespace MyApp.Models; public record Person(...);
// Program.cs
var p=new Person(...);
```
