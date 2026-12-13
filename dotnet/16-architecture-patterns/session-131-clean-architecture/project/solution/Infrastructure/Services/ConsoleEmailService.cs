using CleanArch131.Application.Interfaces;

namespace CleanArch131.Infrastructure.Services;

public class ConsoleEmailService : IEmailService
{
    public Task SendWelcomeEmailAsync(string email, string name)
    {
        Console.WriteLine($"Welcome email sent to {name} ({email})");
        return Task.CompletedTask;
    }
}
