# جلسه ۷۱ — Socket (TCP/UDP)

## اهداف یادگیری
- TcpListener و TcpClient
- UDP با UdpClient
- Simple chat server/client
- Socket به‌جای HTTP

## پیش‌نیازها
- جلسهٔ ۷۰

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. TcpListener — Server

```csharp
using var listener = new TcpListener(IPAddress.Loopback, 5000);
listener.Start();
Console.WriteLine("Server listening on port 5000...");

while (true)
{
    var client = await listener.AcceptTcpClientAsync();
    _ = Task.Run(() => HandleClientAsync(client));
}

static async Task HandleClientAsync(TcpClient client)
{
    await using var stream = client.GetStream();
    var buffer = new byte[1024];
    int bytesRead = await stream.ReadAsync(buffer);
    var message = Encoding.UTF8.GetString(buffer, 0, bytesRead);
    Console.WriteLine($"Received: {message}");
    client.Close();
}
```

## ۲. TcpClient — Client

```csharp
using var client = new TcpClient();
await client.ConnectAsync("localhost", 5000);

await using var stream = client.GetStream();
var message = Encoding.UTF8.GetBytes("Hello Server!");
await stream.WriteAsync(message);
```

## ۳. UDP — UdpClient

```csharp
// UDP — connectionless، سریع ولی بدون guarantee
using var udp = new UdpClient(5000);
var result = await udp.ReceiveAsync();
Console.WriteLine($"From {result.RemoteEndPoint}: {Encoding.UTF8.GetString(result.Buffer)}");

// Send
await udp.SendAsync(data, data.Length, "localhost", 5001);
```

## ۴. TCP vs UDP

| Feature | TCP | UDP |
|---|---|---|
| Connection | Reliable | Connectionless |
| Order | Guaranteed | Not guaranteed |
| Speed | Slower | Faster |
| Use case | HTTP, file transfer | Streaming, gaming, DNS |

## ۵. Socket؟

- Real-time communication (chat, gaming)
- Custom protocols
- High-performance scenarios
- gRPC (روی HTTP/2)

برای بیشتر web apps → HTTP/REST یا gRPC بهتر است.

## ۶. Simple Chat Server

```csharp
// Server
var clients = new List<TcpClient>();
while (true)
{
    var client = await listener.AcceptTcpClientAsync();
    clients.Add(client);
    _ = Task.Run(() => BroadcastAsync(client, clients));
}
```

## ۷. Best Practices

- `await` برای async I/O
- `CancellationToken` برای graceful shutdown
- Buffer size مناسب (4KB-64KB)
- Thread safety برای shared state
- `using`/`await using` برای cleanup

## ۸. Security

- Validate input — socket data untrusted
- Authentication قبل از data exchange
- Rate limiting برای DDoS prevention
- TLS برای sensitive data (SslStream)

## جمع‌بندی
- TCP برای reliable communication
- UDP برای fast, loss-tolerant
- Socket برای custom protocols و real-time
- برای web → HTTP/gRPC
- جلسهٔ بعد: gRPC
