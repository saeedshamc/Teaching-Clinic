using DddIntro133.Domain.DomainServices;
using DddIntro133.Domain.Entities;
using DddIntro133.Domain.ValueObjects;

namespace DddIntro133.Application;

public class PatientApplicationService
{
    private readonly AppointmentScheduler _scheduler = new();
    private readonly List<Patient> _patients = new();
    private int _nextId = 1;

    public Patient RegisterPatient(string name, int age, string? email = null)
    {
        var patient = new Patient(name, age, email);
        // Set Id via reflection or make it settable for demo
        _patients.Add(patient);
        return patient;
    }

    public Appointment BookAppointment(Patient patient, DateTime dateTime, decimal fee)
    {
        var existingCount = _patients.SelectMany(p => p.Appointments)
            .Count(a => a.DateTime.Date == dateTime.Date);

        if (!_scheduler.CanSchedule(patient, dateTime, existingCount))
            throw new InvalidOperationException("Cannot schedule appointment at this time");

        var appointment = new Appointment(0, dateTime, new Money(fee));
        patient.AddAppointment(appointment);
        return appointment;
    }

    public IEnumerable<Patient> GetPatients() => _patients;
}
