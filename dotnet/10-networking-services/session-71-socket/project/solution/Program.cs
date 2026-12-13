// پاسخ پروژهٔ جلسه ۷۱ — Simple Chat Server
using System.Net;
using System.Net.Sockets;
using System.Text;

Console.WriteLine("=== Multi-client Chat Server ===");
Console.WriteLine("Server on localhost:6000");
Console.WriteLine("Connect with: telnet localhost 6000 یا TCP client");

var clients = new List<TcpClient>();
var usernames = new Dictionary<TcpClient, string>();

using var listener = new TcpListener(IPAddress.Loopback, 6000);
listener.Start();

while (true)
{
    var client = await listener.AcceptTcpClientAsync();
    clients.Add(client);
    _ = Task.Run(() => HandleClientAsync(client, clients));
}

static async Task HandleClientAsync(TcpClient client, List<TcpClient> clients)
{
    await using var stream = client.GetStream();
    var buffer = new byte[1024];
    try
    {
        while (true)
        {
            int read = await stream.ReadAsync(buffer);
            if (read == 0) break;
            var msg = Encoding.UTF8.GetString(buffer, 0, read);
            // Broadcast to all clients
            foreach (var c in clients.Where(x => x != client))
            {
                await c.GetStream().WriteAsync(Encoding.UTF8.GetBytes($"[Other]: {msg}"));
            }
        }
    }
    catch { }
    finally { clients.Remove(client); client.Close(); }
}
