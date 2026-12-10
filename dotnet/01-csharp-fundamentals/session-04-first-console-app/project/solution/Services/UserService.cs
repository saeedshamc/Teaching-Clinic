using MyApp.Models;

namespace MyApp.Services;

public class UserService
{
    public List<User> GetSampleUsers() => new()
    {
        new User { Name = "سارا", Age = 28 },
        new User { Name = "علی", Age = 35 },
        new User { Name = "مریم", Age = 22 },
    };
}
