# پاسخ تمرین‌های جلسه ۱۵

## آسان
1. `Console.WriteLine(DateTime.Now.ToString("yyyy/MM/dd HH:mm"));`
2. `Guid.NewGuid().ToString()[..8]`
3. `decimal total = items.Sum(i => i.Price * 1.10m);`

## متوسط
4. `var dob = new DateOnly(2000,5,20); int age = DateOnly.FromDateTime(DateTime.Today).Year - dob.Year; if(DateOnly.FromDateTime(DateTime.Today) < dob.AddYears(age)) age--;`
5. `switch(status){ case Status.Pending: ... }`

## سخت
```csharp
var meeting = DateTime.Now.AddDays(2).AddHours(3);
var ts = meeting - DateTime.Now;
Console.WriteLine($"{ts.Days} روز و {ts.Hours} ساعت تا شروع");
```
