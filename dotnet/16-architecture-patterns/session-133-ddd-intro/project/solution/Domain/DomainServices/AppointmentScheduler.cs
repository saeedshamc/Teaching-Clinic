using DddIntro133.Domain.Entities;

namespace DddIntro133.Domain.DomainServices;

public class AppointmentScheduler
{
    public bool CanSchedule(Patient patient, DateTime dateTime, int existingAppointments)
    {
        // Domain service: complex business rule spanning entities
        if (!patient.CanBookAppointment(dateTime)) return false;
        if (existingAppointments >= 5) return false; // max 5 appointments per day
        if (dateTime.Hour < 8 || dateTime.Hour > 18) return false; // working hours
        return true;
    }
}
