// جلسه ۴۴ — Channels
using System.Threading.Channels;

// ۱. Unbounded channel
Console.WriteLine("=== Unbounded Channel ===");
var channel = Channel.CreateUnbounded<int>();

// Producer
_ = Task.Run(async () =>
{
    for (int i = 0; i < 10; i++)
    {
        await channel.Writer.WriteAsync(i);
        Console.WriteLine($"  Produced {i}");
        await Task.Delay(10);
    }
    channel.Writer.Complete();
});

// Consumer
await foreach (var item in channel.Reader.ReadAllAsync())
{
    Console.WriteLine($"  Consumed {item}");
}

// ۲. Bounded channel با FullMode
Console.WriteLine("\n=== Bounded Channel ===");
var bounded = Channel.CreateBounded<int>(new BoundedChannelOptions(3)
{
    FullMode = BoundedChannelFullMode.Wait,
    SingleReader = true
});

_ = Task.Run(async () =>
{
    for (int i = 0; i < 5; i++)
    {
        await bounded.Writer.WriteAsync(i);
        Console.WriteLine($"  Wrote {i}");
        await Task.Delay(50);
    }
    bounded.Writer.Complete();
});

await foreach (var item in bounded.Reader.ReadAllAsync())
{
    Console.WriteLine($"  Read {item}");
    await Task.Delay(100);   // consumer کندتر — producer صبر می‌کند
}

// ۳. Pipeline — دو stage
Console.WriteLine("\n=== Pipeline ===");
var stage1 = Channel.CreateUnbounded<int>();
var stage2 = Channel.CreateUnbounded<int>();

_ = Task.Run(async () =>
{
    for (int i = 1; i <= 5; i++)
    {
        await stage1.Writer.WriteAsync(i);
        await Task.Delay(20);
    }
    stage1.Writer.Complete();
});

_ = Task.Run(async () =>
{
    await foreach (var n in stage1.Reader.ReadAllAsync())
    {
        await stage2.Writer.WriteAsync(n * n);
        await Task.Delay(30);
    }
    stage2.Writer.Complete();
});

await foreach (var result in stage2.Reader.ReadAllAsync())
    Console.WriteLine($"  Result: {result}");
