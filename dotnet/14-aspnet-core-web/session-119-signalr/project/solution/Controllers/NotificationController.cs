using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using SignalRApp.Hubs;

namespace SignalRApp.Controllers;

[ApiController]
[Route("api/[controller]")]
public class NotificationController : ControllerBase
{
    private readonly IHubContext<NotificationHub> _hubContext;
    public NotificationController(IHubContext<NotificationHub> hubContext)
        => _hubContext = hubContext;

    [HttpPost("patient/{patientId}/update")]
    public async Task<IActionResult> NotifyPatientUpdate(int patientId, [FromBody] object data)
    {
        await _hubContext.Clients.Group($"patient-{patientId}")
            .SendAsync("PatientUpdated", data);
        return Ok(new { message = "Notification sent" });
    }
}
