// جلسه ۷۳ — Background Service (demo بدون DI)
using System.Threading;

Console.WriteLine("=== Background Service Demo ===");
Console.WriteLine("Simulating BackgroundService.ExecuteAsync");

var cts = new CancellationTokenSource();
var worker = Task.Run(() => WorkerLoopAsync(cts.Token));

await Task.Delay(3500);   // run for 3.5 seconds
Console.WriteLine("Stopping worker...");
cts.Cancel();
await worker;
Console.WriteLine("Worker stopped gracefully");

static async Task WorkerLoopAsync(CancellationToken token)
{
    int count = 0;
    while (!token.IsCancellationRequested)
    {
        count++;
        Console.WriteLine($"[{DateTime.Now:HH:mm:ss}] Worker iteration {count}");
        try
        {
            await Task.Delay(1000, token);
        }
        catch (OperationCanceledException)
        {
            break;
        }
    }
}

// Real BackgroundService در Worker template:
/*
public class Worker : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            // do work
            await Task.Delay(1000, stoppingToken);
        }
    }
}
*/
