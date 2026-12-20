namespace ClinicWorker150.Services;

public interface INotificationChannel
{
    Task SendAsync(string recipient, string message, CancellationToken ct);
}

public class ConsoleNotificationChannel : INotificationChannel
{
    public Task SendAsync(string recipient, string message, CancellationToken ct)
    {
        Console.WriteLine($"[{DateTime.Now:HH:mm:ss}] NOTIFY {recipient}: {message}");
        return Task.CompletedTask;
    }
}
