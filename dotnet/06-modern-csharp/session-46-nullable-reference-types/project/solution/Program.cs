// پاسخ پروژهٔ جلسه ۴۶
#nullable enable

public class User
{
    public required string Name { get; set; }
    public required string Email { get; set; }
    public string? Phone { get; set; }
    public string? Address { get; set; }
}

public class UserDto
{
    public string Name { get; set; } = "";
    public string Email { get; set; } = "";
    public string? Phone { get; set; }
    public string? Address { get; set; }
}

public static class UserService
{
    public static User? FindUser(Dictionary<int, User> users, int id)
        => users.TryGetValue(id, out var u) ? u : null;

    public static UserDto ToDto(User u) => new()
    {
        Name = u.Name,
        Email = u.Email,
        Phone = u.Phone,
        Address = u.Address
    };

    public static string FormatPhone(User u) => u.Phone ?? "ثبت نشده";
}

var users = new Dictionary<int, User>
{
    [1] = new() { Name = "علی", Email = "a@b.com", Phone = "0912" },
    [2] = new() { Name = "سارا", Email = "s@b.com" },
};

var u1 = UserService.FindUser(users, 1);
var u2 = UserService.FindUser(users, 99);
Console.WriteLine($"User1: {u1?.Name} — {UserService.FormatPhone(u1!)}");
Console.WriteLine($"User2: {u2?.Name ?? "not found"}");
Console.WriteLine($"DTO: {System.Text.Json.JsonSerializer.Serialize(UserService.ToDto(u1!))}");
