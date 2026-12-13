namespace ConfigLogging114.Services;

public interface ILoggingService
{
    void LogAllLevels();
}

public class LoggingService : ILoggingService
{
    private readonly ILogger<LoggingService> _logger;
    public LoggingService(ILogger<LoggingService> logger) => _logger = logger;

    public void LogAllLevels()
    {
        _logger.LogTrace("This is a TRACE message");
        _logger.LogDebug("This is a DEBUG message");
        _logger.LogInformation("This is an INFO message");
        _logger.LogWarning("This is a WARNING message");
        _logger.LogError("This is an ERROR message");
        _logger.LogCritical("This is a CRITICAL message");

        // Structured logging
        _logger.LogInformation("User {UserId} performed action {Action} at {Timestamp}",
            123, "login", DateTime.UtcNow);
    }
}
