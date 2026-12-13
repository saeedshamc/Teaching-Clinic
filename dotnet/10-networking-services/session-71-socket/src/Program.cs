// جلسه ۷۱ — Socket TCP demo (local)
using System.Net;
using System.Net.Sockets;
using System.Text;

Console.WriteLine("=== TCP Socket Demo ===");
Console.WriteLine("Starting server on localhost:5555...");

// Start server in background
var serverTask = Task.Run(async () =>
{
    using var listener = new TcpListener(IPAddress.Loopback, 5555);
    listener.Start();
    Console.WriteLine("Server listening...");

    using var client = await listener.AcceptTcpClientAsync();
    Console.WriteLine("Client connected!");

    await using var stream = client.GetStream();
    var buffer = new byte[1024];
    int bytesRead = await stream.ReadAsync(buffer);
    var message = Encoding.UTF8.GetString(buffer, 0, bytesRead);
    Console.WriteLine($"Server received: {message}");

    var response = Encoding.UTF8.GetBytes($"Echo: {message}");
    await stream.WriteAsync(response);
    Console.WriteLine("Server sent response");
});

// Give server time to start
await Task.Delay(500);

// Client
using var tcpClient = new TcpClient();
await tcpClient.ConnectAsync("localhost", 5555);
Console.WriteLine("Client connected to server");

await using var clientStream = tcpClient.GetStream();
var msg = Encoding.UTF8.GetBytes("Hello from client!");
await clientStream.WriteAsync(msg);
Console.WriteLine("Client sent message");

var buffer = new byte[1024];
int bytesRead = await clientStream.ReadAsync(buffer);
var response = Encoding.UTF8.GetString(buffer, 0, bytesRead);
Console.WriteLine($"Client received: {response}");

await serverTask;
Console.WriteLine("\n=== UDP Demo ===");
Console.WriteLine("UDP is connectionless — send/receive without connection");
Console.WriteLine("var udp = new UdpClient(5000);");
Console.WriteLine("await udp.SendAsync(data, data.Length, \"localhost\", 5001);");
