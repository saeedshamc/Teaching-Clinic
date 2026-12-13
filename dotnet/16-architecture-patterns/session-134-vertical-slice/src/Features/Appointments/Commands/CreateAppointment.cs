using Microsoft.EntityFrameworkCore;
using VerticalSlice134.Data;

namespace VerticalSlice134.Features.Appointments.Commands;

public class Appointment
{
    public int Id { get; set; }
    public int PatientId { get; set; }
    public DateTime DateTime { get; set; }
    public string Status { get; set; } = "Scheduled";
}

public record CreateAppointmentCommand(int PatientId, DateTime DateTime);

public class CreateAppointmentHandler
{
    private readonly AppDbContext _db;
    public CreateAppointmentHandler(AppDbContext db) => _db = db;

    public async Task<Appointment> Handle(CreateAppointmentCommand command)
    {
        var appointment = new Appointment
        {
            PatientId = command.PatientId,
            DateTime = command.DateTime
        };
        _db.Appointments.Add(appointment);
        await _db.SaveChangesAsync();
        return appointment;
    }
}
