namespace Patterns129.Creational;

public interface INotification
{
    void Send(string recipient, string message);
}

public class EmailNotification : INotification
{
    public void Send(string recipient, string message) =>
        Console.WriteLine($"Email to {recipient}: {message}");
}

public class SmsNotification : INotification
{
    public void Send(string recipient, string message) =>
        Console.WriteLine($"SMS to {recipient}: {message}");
}

public class PushNotification : INotification
{
    public void Send(string recipient, string message) =>
        Console.WriteLine($"Push to {recipient}: {message}");
}

public class NotificationFactory
{
    public INotification Create(string type) => type.ToLower() switch
    {
        "email" => new EmailNotification(),
        "sms" => new SmsNotification(),
        "push" => new PushNotification(),
        _ => throw new ArgumentException($"Unknown type: {type}")
    };
}
