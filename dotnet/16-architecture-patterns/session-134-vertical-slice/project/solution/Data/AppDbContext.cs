using Microsoft.EntityFrameworkCore;
using VerticalSlice134.Features.Patients.Commands;
using VerticalSlice134.Features.Appointments.Commands;

namespace VerticalSlice134.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<Patient> Patients => Set<Patient>();
    public DbSet<Appointment> Appointments => Set<Appointment>();
}
