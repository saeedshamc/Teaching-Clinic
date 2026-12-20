using ClinicApi149.Data;
using ClinicApi149.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<ClinicDbContext>(opt =>
    opt.UseSqlite(builder.Configuration.GetConnectionString("Default")
        ?? "Data Source=clinic.db"));

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<ClinicDbContext>();
    db.Database.EnsureCreated();
    if (!db.Patients.Any())
    {
        db.Patients.AddRange(
            new Patient { Name = "Ali Rezaei", Age = 34, Phone = "09120000001", Diagnosis = "Checkup" },
            new Patient { Name = "Sara Ahmadi", Age = 28, Phone = "09120000002", Diagnosis = "Flu" });
        db.SaveChanges();
    }
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.MapGet("/api/patients", async (ClinicDbContext db) =>
    await db.Patients.OrderBy(p => p.Id).ToListAsync());

app.MapGet("/api/patients/{id}", async (int id, ClinicDbContext db) =>
    await db.Patients.FindAsync(id) is Patient p ? Results.Ok(p) : Results.NotFound());

app.MapPost("/api/patients", async (Patient patient, ClinicDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(patient.Name) || patient.Age <= 0)
        return Results.BadRequest("Name and valid age are required.");
    db.Patients.Add(patient);
    await db.SaveChangesAsync();
    return Results.Created($"/api/patients/{patient.Id}", patient);
});

app.MapPut("/api/patients/{id}", async (int id, Patient updated, ClinicDbContext db) =>
{
    var patient = await db.Patients.FindAsync(id);
    if (patient is null) return Results.NotFound();
    patient.Name = updated.Name;
    patient.Age = updated.Age;
    patient.Phone = updated.Phone;
    patient.Diagnosis = updated.Diagnosis;
    await db.SaveChangesAsync();
    return Results.NoContent();
});

app.MapDelete("/api/patients/{id}", async (int id, ClinicDbContext db) =>
{
    var patient = await db.Patients.FindAsync(id);
    if (patient is null) return Results.NotFound();
    db.Patients.Remove(patient);
    await db.SaveChangesAsync();
    return Results.NoContent();
});

app.MapGet("/health", () => Results.Ok(new { status = "healthy" }));
app.Run();
