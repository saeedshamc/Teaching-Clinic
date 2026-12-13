# جلسه ۱۲۹ — Design Patterns: Creational

## اهداف یادگیری
- Creational design patterns
- Singleton pattern
- Factory pattern
- Builder pattern
- Prototype pattern
- When to use each pattern

## پیش‌نیازها
- جلسات OOP

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Creational Patterns

الگوهایی برای object creation — کنترل می‌کنند objects چگونه ساخته می‌شوند.

## ۲. Singleton

یک instance فقط — global access:

```csharp
public class AppConfig
{
    private static AppConfig? _instance;
    private static readonly object _lock = new();

    public static AppConfig Instance
    {
        get
        {
            if (_instance == null)
            {
                lock (_lock)
                {
                    _instance ??= new AppConfig();
                }
            }
            return _instance;
        }
    }
}
```

**Use:** Configuration, logging, caching — shared resources.

## 3. Factory

Create objects بدون specify exact class:

```csharp
public interface INotification { void Send(string to, string msg); }

public class NotificationFactory
{
    public INotification Create(string type) => type.ToLower() switch
    {
        "email" => new EmailNotification(),
        "sms" => new SmsNotification(),
        "push" => new PushNotification(),
        _ => throw new ArgumentException()
    };
}
```

**Use:** When creation logic is complex or type depends on input.

## 4. Builder

Step-by-step object construction:

```csharp
var report = new ReportBuilder()
    .WithTitle("Monthly Report")
    .WithAuthor("John Doe")
    .AddSection("Intro")
    .AddSection("Results")
    .AddChart("Sales")
    .Build();
```

**Use:** Complex objects with many optional parameters.

## 5. Prototype

Clone existing objects:

```csharp
public class Document : ICloneable
{
    public object Clone() => new Document
    {
        Title = Title,
        Content = Content,
        Tags = new List<string>(Tags)
    };
}
```

**Use:** When cloning is cheaper than creating from scratch.

## 6. Comparison

| Pattern | Purpose | Use Case |
|---|---|---|
| Singleton | One instance | Config, cache |
| Factory | Create objects | Type depends on input |
| Builder | Step-by-step | Complex objects |
| Prototype | Clone objects | Expensive creation |

## 7. Best Practices

- Don't overuse Singleton — prefer DI
- Factory for complex creation logic
- Builder for objects with many parameters
- Prototype for expensive object creation
- Consider modern C# features (records, primary constructors)

## 8. پروژهٔ این جلسه

- Singleton config
- Notification factory
- Report builder
- Document prototype

## جمع‌بندی
- Creational = object creation patterns
- Singleton = one instance
- Factory = create by type
- Builder = step-by-step
- Prototype = clone
- جلسهٔ بعد: Structural/Behavioral Patterns
