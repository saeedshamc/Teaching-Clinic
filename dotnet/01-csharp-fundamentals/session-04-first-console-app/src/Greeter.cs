namespace MyApp.Services;

// یک کلاس کمکی در فایل جدا — همهٔ .csها کامپایل می‌شوند
public class Greeter
{
    private readonly string _name;

    public Greeter(string name) => _name = name;

    public string Greet() => $"سلام {_name}، خوش آمدید!";
}
