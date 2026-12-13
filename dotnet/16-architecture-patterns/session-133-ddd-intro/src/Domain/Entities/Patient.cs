using DddIntro133.Domain.ValueObjects;

namespace DddIntro133.Domain.Entities;

public class Patient
{
    public int Id { get; private set; }
    public string Name { get; private set; } = "";
    public int Age { get; private set; }
    public Email? Email { get; private set; }
    private readonly List<Appointment> _appointments = new();
    public IReadOnlyList<Appointment> Appointments => _appointments.AsReadOnly();

    private Patient() { } // EF Core

    public Patient(string name, int age, string? email = null)
    {
        if (string.IsNullOrWhiteSpace(name)) throw new ArgumentException("Name required");
        if (age < 0 || age > 150) throw new ArgumentException("Invalid age");
        Name = name;
        Age = age;
        Email = email != null ? new Email(email) : null;
    }

    public void AddAppointment(Appointment appointment)
    {
        if (appointment.PatientId != 0 && appointment.PatientId != Id)
            throw new InvalidOperationException("Appointment belongs to different patient");
        _appointments.Add(appointment);
    }

    public bool CanBookAppointment(DateTime dateTime)
    {
        // Domain rule: no appointments on weekends
        return dateTime.DayOfWeek != DayOfWeek.Friday;
    }
}
