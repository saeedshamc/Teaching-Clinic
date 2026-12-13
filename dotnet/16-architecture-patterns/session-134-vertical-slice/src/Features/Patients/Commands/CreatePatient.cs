using Microsoft.EntityFrameworkCore;
using VerticalSlice134.Data;

namespace VerticalSlice134.Features.Patients.Commands;

public class Patient
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Age { get; set; }
    public string? Email { get; set; }
}

public record CreatePatientCommand(string Name, int Age, string? Email);

public class CreatePatientHandler
{
    private readonly AppDbContext _db;
    public CreatePatientHandler(AppDbContext db) => _db = db;

    public async Task<Patient> Handle(CreatePatientCommand command)
    {
        var patient = new Patient
        {
            Name = command.Name,
            Age = command.Age,
            Email = command.Email
        };
        _db.Patients.Add(patient);
        await _db.SaveChangesAsync();
        return patient;
    }
}
