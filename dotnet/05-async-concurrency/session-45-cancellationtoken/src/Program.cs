// جلسه ۴۵ — CancellationToken

// ۱. CancellationTokenSource ساده
Console.WriteLine("=== Basic Cancellation ===");
var cts = new CancellationTokenSource();
var token = cts.Token;

var task = Task.Run(async () =>
{
    for (int i = 0; i < 20; i++)
    {
        token.ThrowIfCancellationRequested();
        Console.WriteLine($"  Working {i}...");
        await Task.Delay(100, token);
    }
}, token);

// cancel بعد از ۵۰۰ms
await Task.Delay(500);
Console.WriteLine("Cancelling...");
cts.Cancel();

try { await task; }
catch (OperationCanceledException) { Console.WriteLine("Task cancelled successfully"); }

// ۲. CancelAfter — timeout
Console.WriteLine("\n=== CancelAfter ===");
var timeoutCts = new CancellationTokenSource();
timeoutCts.CancelAfter(TimeSpan.FromMilliseconds(300));

try
{
    await Task.Delay(5000, timeoutCts.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Timed out after 300ms");
}

// ۳. IsCancellationRequested — check-based
Console.WriteLine("\n=== Check-based ===");
var checkCts = new CancellationTokenSource();
var checkTask = Task.Run(() =>
{
    int i = 0;
    while (!checkCts.Token.IsCancellationRequested && i < 100)
    {
        Thread.Sleep(20);
        i++;
    }
    return i;
});
await Task.Delay(200);
checkCts.Cancel();
var iterations = await checkTask;
Console.WriteLine($"Stopped after {iterations} iterations");

// ۴. Linked tokens
Console.WriteLine("\n=== Linked tokens ===");
var cts1 = new CancellationTokenSource();
var cts2 = new CancellationTokenSource();
using var linked = CancellationTokenSource.CreateLinkedTokenSource(cts1.Token, cts2.Token);

var linkedTask = Task.Run(() =>
{
    try
    {
        while (true)
        {
            linked.Token.ThrowIfCancellationRequested();
            Thread.Sleep(50);
        }
    }
    catch (OperationCanceledException) { return "cancelled"; }
});

await Task.Delay(100);
cts2.Cancel();   // cancel دوم — linked هم cancel می‌شود
Console.WriteLine($"Linked task: {await linkedTask}");

// ۵. Register callback
Console.WriteLine("\n=== Register callback ===");
var regCts = new CancellationTokenSource();
using var reg = regCts.Token.Register(() => Console.WriteLine("  → Cancellation callback fired"));
await Task.Delay(50);
regCts.Cancel();
await Task.Delay(50);
