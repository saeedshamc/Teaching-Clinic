// پاسخ پروژهٔ جلسه ۴۴
using System.Threading.Channels;

public class DataPipeline
{
    private readonly Channel<int> _ingest = Channel.CreateBounded<int>(new BoundedChannelOptions(10) { FullMode = BoundedChannelFullMode.Wait });
    private readonly Channel<int> _transform = Channel.CreateBounded<int>(new BoundedChannelOptions(10) { FullMode = BoundedChannelFullMode.Wait });
    private readonly Channel<string> _output = Channel.CreateUnbounded<string>();

    public async Task RunAsync(int count, CancellationToken ct = default)
    {
        var ingestTask = Task.Run(async () =>
        {
            for (int i = 1; i <= count; i++)
            {
                await _ingest.Writer.WriteAsync(i, ct);
                await Task.Delay(10);
            }
            _ingest.Writer.Complete();
        }, ct);

        var transformTask = Task.Run(async () =>
        {
            await foreach (var n in _ingest.Reader.ReadAllAsync(ct))
            {
                await _transform.Writer.WriteAsync(n * n, ct);
                await Task.Delay(15);
            }
            _transform.Writer.Complete();
        }, ct);

        var outputTask = Task.Run(async () =>
        {
            await foreach (var n in _transform.Reader.ReadAllAsync(ct))
                await _output.Writer.WriteAsync($"Processed: {n}", ct);
            _output.Writer.Complete();
        }, ct);

        await foreach (var result in _output.Reader.ReadAllAsync(ct))
            Console.WriteLine(result);

        await Task.WhenAll(ingestTask, transformTask, outputTask);
    }
}

var pipeline = new DataPipeline();
await pipeline.RunAsync(10);
Console.WriteLine("Pipeline completed");
