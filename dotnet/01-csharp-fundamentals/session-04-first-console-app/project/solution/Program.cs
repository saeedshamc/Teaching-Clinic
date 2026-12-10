// پاسخ پروژهٔ جلسه ۴ — Program.cs
using MyApp.Models;
using MyApp.Services;

var service = new UserService();
foreach (var user in service.GetSampleUsers())
{
    Console.WriteLine($"{user.Name} — {user.Age} سال");
}
