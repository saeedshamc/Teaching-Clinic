# جلسه ۵۰ — Primary Constructors و Collection Expressions

## اهداف یادگیری
- primary constructor در class/struct
- collection expression `[...]` برای لیست‌ها
- spread operator `..`

## پیش‌نیازها
- جلسهٔ ۴۹

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Primary Constructor (C# 12)

```csharp
// قدیمی
public class Person
{
    private readonly string _name;
    private readonly int _age;

    public Person(string name, int age)
    {
        _name = name;
        _age = age;
    }

    public string Name => _name;
    public int Age => _age;
}

// جدید — primary constructor
public class Person(string name, int age)
{
    public string Name { get; } = name;
    public int Age { get; } = age;
}

// یا مستقیم capture:
public class Person2(string name, int age)
{
    public string Name => name;   // name در دسترس است
    public int Age => age;
}
```

## ۲. Primary Constructor در struct

```csharp
public struct Point(int x, int y)
{
    public int X { get; } = x;
    public int Y { get; } = y;
    public double Distance => Math.Sqrt(X * X + Y * Y);
}
```

## ۳. Collection Expressions (C# 12)

```csharp
// قدیمی
int[] nums = new int[] { 1, 2, 3 };
List<int> list = new List<int> { 1, 2, 3 };
List<int> list2 = new() { 1, 2, 3 };

// جدید — collection expression
int[] nums = [1, 2, 3];
List<int> list = [1, 2, 3];
IEnumerable<int> seq = [1, 2, 3];   // هر collection type

// spread operator
int[] more = [.. nums, 4, 5];       // 1,2,3,4,5
int[] combined = [.. nums, .. more];
```

## ۴. Collection Expression در متد

```csharp
static int[] MakeRange(int start, int count) =>
    [.. Enumerable.Range(start, count)];

static List<string> Names() => ["Ali", "Reza", "Sara"];
```

## ۵. Dictionary/Set Expressions

```csharp
// Dictionary
var dict = new Dictionary<string, int>
{
    ["a"] = 1,
    ["b"] = 2
};

// Set
var set = new HashSet<int> { 1, 2, 3 };
```

## ۶. Primary Constructor + Collection Expression

```csharp
public class Team(string name, params Player[] players)
{
    public string Name { get; } = name;
    public Player[] Players { get; } = players;
    public int Count => Players.Length;
}

var team = new Team("Dragons", new Player("Ali"), new Player("Reza"));
Console.WriteLine($"{team.Name}: {team.Count} players");
```

## ۷. Best Practice

- primary constructor برای classهای ساده با encapsulation
- collection expression برای کوتاه‌تر و خواناتر
- spread برای merge کردن collections

## خطاهای رایج
- primary constructor در interface → مجاز نیست
- collection expression در .NET < 8 → نیاز به LangVersion preview
- spread روی non-enumerable → کامپایل نمی‌شود

## جمع‌بندی
- primary constructor برای constructorهای ساده
- `[...]` برای collection initialization
- `..` برای spread
- جلسهٔ بعد: Span/Memory
