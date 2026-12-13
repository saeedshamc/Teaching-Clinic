using Validation115.Models;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

var patients = new List<Patient>();

// POST with automatic validation
app.MapPost("/api/patients", (Patient patient) =>
{
    patient.Id = patients.Count + 1;
    patients.Add(patient);
    return Results.Created($"/api/patients/{patient.Id}", patient);
})
.AddEndpointFilter(async (context, next) =>
{
    var patient = context.Arguments.OfType<Patient>().FirstOrDefault();
    if (patient != null && !patient.IsValid())
    {
        return Results.ValidationProblem(new Dictionary<string, string[]>
        {
            ["Age"] = ["Patient must be at least 0 years old"]
        });
    }
    return await next(context);
});

app.MapGet("/api/patients", () => Results.Ok(patients));
app.Run();
