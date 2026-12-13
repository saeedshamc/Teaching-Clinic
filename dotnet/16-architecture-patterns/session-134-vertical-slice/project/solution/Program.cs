using Microsoft.EntityFrameworkCore;
using VerticalSlice134.Data;
using VerticalSlice134.Features.Patients.Commands;
using VerticalSlice134.Features.Patients.Queries;
using VerticalSlice134.Features.Appointments.Commands;
using VerticalSlice134.Features.Appointments.Queries;

// Setup
var options = new DbContextOptionsBuilder<AppDbContext>()
    .UseInMemoryDatabase("ClinicDb")
    .Options;

using var db = new AppDbContext(options);

// Vertical Slice handlers — each feature is self-contained
var createPatient = new CreatePatientHandler(db);
var getPatients = new GetPatientsHandler(db);
var getPatientById = new GetPatientByIdHandler(db);
var createAppointment = new CreateAppointmentHandler(db);
var getAppointments = new GetAppointmentsHandler(db);

Console.WriteLine("=== Vertical Slice Architecture Demo ===\n");

// Feature: Patients
var patient1 = await createPatient.Handle(new CreatePatientCommand("Ali", 35, "ali@test.com"));
var patient2 = await createPatient.Handle(new CreatePatientCommand("Sara", 28, null));
Console.WriteLine($"Created patients: {patient1.Name}, {patient2.Name}");

var allPatients = await getPatients.Handle();
Console.WriteLine($"Total patients: {allPatients.Count}");

var found = await getPatientById.Handle(patient1.Id);
Console.WriteLine($"Found patient: {found?.Name}");

// Feature: Appointments
var appointment = await createAppointment.Handle(
    new CreateAppointmentCommand(patient1.Id, DateTime.UtcNow.AddDays(1)));
Console.WriteLine($"\nCreated appointment for patient {appointment.PatientId}");

var patientAppointments = await getAppointments.Handle(patient1.Id);
Console.WriteLine($"Patient {patient1.Id} has {patientAppointments.Count} appointments");

var allAppointments = await getAppointments.Handle();
Console.WriteLine($"Total appointments: {allAppointments.Count}");
