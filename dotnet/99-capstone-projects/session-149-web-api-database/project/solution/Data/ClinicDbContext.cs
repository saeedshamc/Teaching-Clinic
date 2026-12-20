using ClinicApi149.Models;
using Microsoft.EntityFrameworkCore;

namespace ClinicApi149.Data;

public class ClinicDbContext : DbContext
{
    public ClinicDbContext(DbContextOptions<ClinicDbContext> options) : base(options) { }
    public DbSet<Patient> Patients => Set<Patient>();
}
