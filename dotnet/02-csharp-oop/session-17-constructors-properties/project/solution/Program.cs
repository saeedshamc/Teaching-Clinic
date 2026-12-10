// پاسخ پروژهٔ جلسه ۱۷
public class UserSettings
{
    public required string Theme { get; init; }
    public string Language { get; init; } = "fa";
    public bool Notifications { get; set; } = true;
}

public class User
{
    public Guid Id { get; } = Guid.NewGuid();
    public string Name { get; }
    public string Email { get; }
    public int Age { get; private set; }
    public UserSettings? Settings { get; private set; }

    public User(string name, string email, int age)
    {
        if (!email.Contains('@')) throw new ArgumentException("ایمیل نامعتبر");
        Name = name; Email = email; Age = age;
    }

    public void UpdateSettings(UserSettings s) => Settings = s;
    public string Report() => $"{Name} <{Email}> — Age:{Age} — Theme:{Settings?.Theme ?? "-"}";
}

var u = new User("سارا احمدی", "sara@mail.com", 28);
u.UpdateSettings(new UserSettings { Theme = "dark" });
Console.WriteLine(u.Report());
