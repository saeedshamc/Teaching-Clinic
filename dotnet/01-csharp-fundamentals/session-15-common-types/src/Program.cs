// جلسه ۱۵ — انواع متداول

// DateTime و TimeSpan
DateTime now = DateTime.Now;
DateTime d = new DateTime(2025, 3, 15, 14, 30, 0);
Console.WriteLine($"Now: {now:yyyy-MM-dd HH:mm}");

TimeSpan twoHours = TimeSpan.FromHours(2);
DateTime later = d.Add(twoHours);
Console.WriteLine($"Later: {later:HH:mm}");
Console.WriteLine($"Days between: {(now.Date - d.Date).Days}");

// DateOnly
DateOnly birthday = new DateOnly(2000, 5, 20);
Console.WriteLine($"Birthday+30: {birthday.AddDays(30):yyyy-MM-dd}");

// Guid
Guid id = Guid.NewGuid();
Console.WriteLine($"Guid: {id}");
Console.WriteLine($"Empty: {Guid.Empty}");

// decimal
decimal price = 19.99m;
decimal tax = price * 0.09m;
Console.WriteLine($"Price+tax: {price + tax:C}");

// enum
Status s = Status.Pending;
Console.WriteLine($"Status: {s} ({(int)s})");

// Tuple
var point = (x: 10, y: 20);
var (px, py) = point;
Console.WriteLine($"Point: ({px}, {py})");
enum Status { Active, Pending, Closed }
