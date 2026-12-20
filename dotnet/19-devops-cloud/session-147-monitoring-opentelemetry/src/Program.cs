using System.Diagnostics;
using System.Diagnostics.Metrics;
using OpenTelemetry.Metrics;
using OpenTelemetry.Resources;
using OpenTelemetry.Trace;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenTelemetry()
    .ConfigureResource(r => r.AddService("clinic-api"))
    .WithTracing(t => t
        .AddAspNetCoreInstrumentation()
        .AddHttpClientInstrumentation()
        .AddConsoleExporter())
    .WithMetrics(m => m
        .AddAspNetCoreInstrumentation()
        .AddHttpClientInstrumentation()
        .AddRuntimeInstrumentation()
        .AddMeter("ClinicMetrics")
        .AddConsoleExporter())
    .WithLogging();

builder.Services.AddHealthChecks();
var app = builder.Build();

var meter = new Meter("ClinicMetrics");
var counter = meter.CreateCounter<int>("clinic.patients.created");

app.MapGet("/", () => "Observability demo");

app.MapGet("/patients/{id}", (int id) =>
{
    counter.Add(1);
    using var activity = Activity.Current;
    activity?.SetTag("patient.id", id);
    return Results.Ok(new { id, name = $"Patient {id}" });
});

app.MapHealthChecks("/health");
app.Run();
