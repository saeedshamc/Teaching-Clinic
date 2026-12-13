using DddIntro133.Application;
using DddIntro133.Domain.ValueObjects;

var app = new PatientApplicationService();

Console.WriteLine("=== DDD Demo ===\n");

// Create value objects
var email = new Email("ali@example.com");
var fee = new Money(50.00m, "USD");
Console.WriteLine($"Email: {email}, Fee: {fee}");

// Register patient
var patient = app.RegisterPatient("Ali Rezaei", 35, "ali@example.com");
Console.WriteLine($"\nPatient: {patient.Name}, Age {patient.Age}");

// Book appointment
try
{
    var appointment = app.BookAppointment(patient, DateTime.UtcNow.AddDays(1).AddHours(10), 50m);
    Console.WriteLine($"Appointment booked: {appointment.DateTime}, Fee: {appointment.Fee}, Status: {appointment.Status}");
}
catch (Exception ex)
{
    Console.WriteLine($"Booking failed: {ex.Message}");
}

// Try invalid booking (past date)
try
{
    var badAppointment = app.BookAppointment(patient, DateTime.UtcNow.AddDays(-1), 50m);
}
catch (Exception ex)
{
    Console.WriteLine($"Past booking correctly rejected: {ex.Message}");
}

// Cancel appointment
var appointments = patient.Appointments.ToList();
if (appointments.Count > 0)
{
    appointments[0].Cancel();
    Console.WriteLine($"Appointment status after cancel: {appointments[0].Status}");
}
