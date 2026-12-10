// پاسخ پروژهٔ جلسه ۱۹
public abstract class Notification
{
    public string Title { get; set; } = "";
    public string Message { get; set; } = "";
    public abstract void Send();
    public override string ToString() => $"[{GetType().Name}] {Title}: {Message}";
}

public class EmailNotification : Notification
{
    public string To { get; set; } = "";
    public override void Send() => Console.WriteLine($"📧 Email به {To}: {Title}");
}

public class SmsNotification : Notification
{
    public string Phone { get; set; } = "";
    public override void Send() => Console.WriteLine($"📱 SMS به {Phone}: {Message[..Math.Min(20, Message.Length)]}...");
}

public class PushNotification : Notification
{
    public string DeviceId { get; set; } = "";
    public override void Send() => Console.WriteLine($"🔔 Push به {DeviceId}: {Title}");
}

var service = new List<Notification>
{
    new EmailNotification { Title="خوش‌آمد", Message="به سیستم خوش آمدید", To="user@mail.com" },
    new SmsNotification { Title="کد", Message="کد شما ۱۲۳۴ است", Phone="0912..." },
    new PushNotification { Title="یادآوری", Message="جلسه فردا", DeviceId="dev-1" },
};
foreach (var n in service) n.Send();
