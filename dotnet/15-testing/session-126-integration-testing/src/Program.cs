using PatientApi126.Models;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
var app = builder.Build();

if (app.Environment.IsDevelopment()) { app.UseSwagger(); app.UseSwaggerUI(); }
app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();
app.MapGet("/", () => "Patient API is running");

var patients = new List<Patient>
{
    new Patient { Id = 1, Name = "Ali", Age = 30 },
    new Patient { Id = 2, Name = "Sara", Age = 25 }
};
app.MapGet("/api/patients", () => Results.Ok(patients));
app.MapGet("/api/patients/{id}", (int id) =>
    patients.FirstOrDefault(p => p.Id == id) is { } p
        ? Results.Ok(p) : Results.NotFound());
app.MapPost("/api/patients", (Patient patient) =>
{
    patient.Id = patients.Max(p => p.Id) + 1;
    patients.Add(patient);
    return Results.Created($"/api/patients/{patient.Id}", patient);
});
app.Run();

public partial class Program { }
