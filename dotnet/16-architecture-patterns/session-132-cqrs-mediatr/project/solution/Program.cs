using CqrsMediatr132.Commands;
using CqrsMediatr132.Queries;
using CqrsMediatr132.Models;
using MediatR;
using Microsoft.Extensions.DependencyInjection;

// Setup DI
var services = new ServiceCollection();
services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(typeof(Program).Assembly));
var provider = services.BuildServiceProvider();
var mediator = provider.GetRequiredService<IMediator>();

// Seed data
Console.WriteLine("=== CQRS with MediatR Demo ===\n");

// QUERIES (read side)
var allPatients = await mediator.Send(new GetAllPatientsQuery());
Console.WriteLine($"Total patients: {allPatients.Count}");
foreach (var p in allPatients)
    Console.WriteLine($"  - {p.Name}, Age {p.Age}");

var patient = await mediator.Send(new GetPatientByIdQuery(1));
Console.WriteLine($"\nPatient 1: {patient?.Name}");

var adults = await mediator.Send(new GetAdultPatientsQuery(18));
Console.WriteLine($"\nAdult patients (18+): {adults.Count}");

// COMMANDS (write side)
var newPatient = await mediator.Send(new CreatePatientCommand("Mohammad", 35, "moh@test.com"));
Console.WriteLine($"\nCreated patient: {newPatient.Name} (ID: {newPatient.Id})");

var deleted = await mediator.Send(new DeletePatientCommand(3));
Console.WriteLine($"Deleted patient 3: {deleted}");

var updated = await mediator.Send(new UpdatePatientCommand(1, "Ali Rezaei", 31));
Console.WriteLine($"Updated patient 1: {updated?.Name}, Age {updated?.Age}");

// Verify
var finalPatients = await mediator.Send(new GetAllPatientsQuery());
Console.WriteLine($"\nFinal patient count: {finalPatients.Count}");
