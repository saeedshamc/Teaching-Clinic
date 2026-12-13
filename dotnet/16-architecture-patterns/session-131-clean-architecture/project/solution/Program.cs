using CleanArch131.Application;
using CleanArch131.Application.Interfaces;
using CleanArch131.Domain;
using CleanArch131.Infrastructure.Repositories;
using CleanArch131.Infrastructure.Services;

// Manual DI (in real app use DI container)
IPatientRepository repository = new InMemoryPatientRepository();
IEmailService emailService = new ConsoleEmailService();
var patientService = new PatientService(repository, emailService);

Console.WriteLine("=== Clean Architecture Demo ===\n");

var patient1 = await patientService.CreatePatientAsync(new Patient
{
    Name = "Ali Rezaei",
    Age = 35,
    Email = "ali@example.com"
});
Console.WriteLine($"Created: {patient1.Name} (ID: {patient1.Id})");

var patient2 = await patientService.CreatePatientAsync(new Patient
{
    Name = "Sara Mohammadi",
    Age = 28
});
Console.WriteLine($"Created: {patient2.Name} (ID: {patient2.Id})");

var allPatients = await patientService.GetAllPatientsAsync();
Console.WriteLine($"\nTotal patients: {allPatients.Count()}");
foreach (var p in allPatients)
    Console.WriteLine($"  - {p.Name}, Age {p.Age}");
