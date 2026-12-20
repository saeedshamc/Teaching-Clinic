using System.Threading.Channels;
using ClinicWorker150.Models;
using ClinicWorker150.Services;

namespace ClinicWorker150.Services;

public class NotificationQueue
{
    private readonly Channel<NotificationJob> _channel =
        Channel.CreateUnbounded<NotificationJob>(new UnboundedChannelOptions
        {
            SingleReader = true,
            SingleWriter = false,
        });

    public ChannelWriter<NotificationJob> Writer => _channel.Writer;
    public ChannelReader<NotificationJob> Reader => _channel.Reader;
}

public class NotificationWorker : BackgroundService
{
    private readonly NotificationQueue _queue;
    private readonly INotificationChannel _channel;
    private readonly ILogger<NotificationWorker> _logger;

    public NotificationWorker(
        NotificationQueue queue,
        INotificationChannel channel,
        ILogger<NotificationWorker> logger)
    {
        _queue = queue;
        _channel = channel;
        _logger = logger;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        _logger.LogInformation("NotificationWorker started.");

        // Demo: enqueue some jobs
        for (var i = 1; i <= 5; i++)
        {
            await _queue.Writer.WriteAsync(new NotificationJob(
                i, $"Patient{i}", $"Appointment reminder #{i}",
                DateTimeOffset.UtcNow), stoppingToken);
        }

        await foreach (var job in _queue.Reader.ReadAllAsync(stoppingToken))
        {
            _logger.LogInformation("Processing job for {Name}", job.PatientName);
            await _channel.SendAsync(job.PatientName, job.Message, stoppingToken);
            await Task.Delay(500, stoppingToken); // simulate work
        }
    }
}
