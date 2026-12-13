# پاسخ تمرین‌های جلسه ۱۱۹

1. Real-time communication — WebSocket-based with fallbacks
2. Methods that clients can call; server sends via Clients.*
3. Group clients by name — send to specific groups only
4. `Groups.AddToGroupAsync` + `Clients.Group(name).SendAsync`
5. `IHubContext<Hub>.Clients.Group(...).SendAsync(...)`
6. `NotificationHub` + `IHubContext` + API endpoint to trigger
