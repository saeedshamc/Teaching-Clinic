// جلسه ۱۶ — کلاس و آبجکت

var p = new Person { Name = "سارا", Age = 25 };
p.Introduce();

// چند نمونه مستقل
var a = new Person { Name = "علی", Age = 30 };
var b = new Person { Name = "رضا", Age = 28 };
a.Introduce(); b.Introduce();

// property با اعتبارسنجی
try
{
    p.Age = -5;
}
catch (ArgumentException ex)
{
    Console.WriteLine($"خطا: {ex.Message}");
}

// static
Console.WriteLine($"تعداد اشخاص ساخته‌شده: {Person.Count}");

public class Person
{
    private int _age;
    public static int Count;

    public Person() => Count++;

    public string Name { get; set; } = "";

    public int Age
    {
        get => _age;
        set => _age = value >= 0 ? value : throw new ArgumentException("سن نمی‌تواند منفی باشد");
    }

    public void Introduce() => Console.WriteLine($"من {Name} هستم، {Age} سال دارم.");
}
