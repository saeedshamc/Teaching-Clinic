using Microsoft.EntityFrameworkCore;
using VerticalSlice134.Data;
using VerticalSlice134.Features.Appointments.Commands;

namespace VerticalSlice134.Features.Appointments.Queries;

public class GetAppointmentsHandler
{
    private readonly AppDbContext _db;
    public GetAppointmentsHandler(AppDbContext db) => _db = db;

    public async Task<List<Appointment>> Handle(int? patientId = null)
    {
        var query = _db.Appointments.AsQueryable();
        if (patientId.HasValue)
            query = query.Where(a => a.PatientId == patientId.Value);
        return await query.ToListAsync();
    }
}
