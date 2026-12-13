# جلسه ۱۱۹ — SignalR Real-time Communication

## اهداف یادگیری
- SignalR چیست و چرا
- Hubs و Hub methods
- Groups و broadcasting
- Client-to-server و server-to-client
- IHubContext برای server-initiated messages
- Connection lifecycle

## پیش‌نیازها
- جلسهٔ ۱۱۸

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. SignalR چیست؟

Real-time communication framework — WebSocket-based با fallback:
- WebSockets (preferred)
- Server-Sent Events
- Long Polling

## ۲. Hub

```csharp
public class ChatHub : Hub
{
    // Client calls this
    public async Task SendMessage(string message)
    {
        // Server sends to all clients
        await Clients.All.SendAsync("ReceiveMessage", message);
    }

    // Connection lifecycle
    public override async Task OnConnectedAsync()
    {
        await Clients.All.SendAsync("UserConnected", Context.ConnectionId);
        await base.OnConnectedAsync();
    }

    public override async Task OnDisconnectedAsync(Exception? exception)
    {
        await Clients.All.SendAsync("UserDisconnected", Context.ConnectionId);
        await base.OnDisconnectedAsync(exception);
    }
}
```

## ۳. Groups

```csharp
public async Task JoinRoom(string roomName)
{
    await Groups.AddToGroupAsync(Context.ConnectionId, roomName);
    await Clients.Group(roomName).SendAsync("UserJoined", Context.ConnectionId);
}

public async Task SendMessage(string roomName, string message)
{
    await Clients.Group(roomName).SendAsync("ReceiveMessage", message);
}
```

## ۴. Server-to-Client (IHubContext)

```csharp
public class NotificationService
{
    private readonly IHubContext<NotificationHub> _hubContext;

    public async Task NotifyPatientUpdate(int patientId, object data)
    {
        await _hubContext.Clients.Group($"patient-{patientId}")
            .SendAsync("PatientUpdated", data);
    }
}
```

## ۵. Client-Side (JavaScript)

```javascript
const connection = new signalR.HubConnectionBuilder()
    .withUrl("/hubs/chat")
    .build();

connection.on("ReceiveMessage", (user, message) => {
    console.log(`${user}: ${message}`);
});

connection.on("UserJoined", (userId, room) => {
    console.log(`${userId} joined ${room}`);
});

await connection.start();
await connection.invoke("JoinRoom", "general");
await connection.invoke("SendMessage", "general", "Hello!");
```

## ۶. Client-Side (C#)

```csharp
var connection = new HubConnectionBuilder()
    .WithUrl("https://localhost:5001/hubs/chat")
    .Build();

connection.On<string, string>("ReceiveMessage", (user, message) =>
    Console.WriteLine($"{user}: {message}"));

await connection.StartAsync();
await connection.InvokeAsync("JoinRoom", "general");
await connection.InvokeAsync("SendMessage", "general", "Hello!");
```

## ۷. Hub Methods vs IHubContext

| Method | Direction | Use |
|---|---|---|
| `Clients.All.SendAsync` | Server → all clients | Broadcast |
| `Clients.Group(name).SendAsync` | Server → group | Group messages |
| `Clients.Client(id).SendAsync` | Server → specific client | Direct message |
| `IHubContext.SendAsync` | Server → client | From outside hub |

## ۸. Best Practices

- Use groups for targeted messaging
- Handle connection lifecycle
- Use IHubContext for background services
- Implement reconnection logic on client
- Consider scaling with Redis backplane

## ۹. پروژهٔ این جلسه

- ChatHub با groups
- NotificationHub برای patient updates
- Server-to-client notifications
- Connection lifecycle

## جمع‌بندی
- SignalR = real-time communication
- Hubs for bidirectional messaging
- Groups for targeted messages
- IHubContext for server-initiated
- جلسهٔ بعد: Caching
