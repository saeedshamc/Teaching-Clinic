using Microsoft.EntityFrameworkCore;
using VerticalSlice134.Data;
using VerticalSlice134.Features.Patients.Commands;

namespace VerticalSlice134.Features.Patients.Queries;

public class GetPatientsHandler
{
    private readonly AppDbContext _db;
    public GetPatientsHandler(AppDbContext db) => _db = db;

    public async Task<List<Patient>> Handle() =>
        await _db.Patients.ToListAsync();
}

public class GetPatientByIdHandler
{
    private readonly AppDbContext _db;
    public GetPatientByIdHandler(AppDbContext db) => _db = db;

    public async Task<Patient?> Handle(int id) =>
        await _db.Patients.FindAsync(id);
}
