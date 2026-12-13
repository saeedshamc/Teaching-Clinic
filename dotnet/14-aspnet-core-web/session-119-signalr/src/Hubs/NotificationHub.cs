using Microsoft.AspNetCore.SignalR;

namespace SignalR119.Hubs;

public class NotificationHub : Hub
{
    public async Task SubscribeToPatient(int patientId)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, $"patient-{patientId}");
    }

    public async Task UnsubscribeFromPatient(int patientId)
    {
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, $"patient-{patientId}");
    }
}
