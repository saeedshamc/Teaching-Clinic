using DddIntro133.Domain.ValueObjects;

namespace DddIntro133.Domain.Entities;

public class Appointment
{
    public int Id { get; private set; }
    public int PatientId { get; private set; }
    public DateTime DateTime { get; private set; }
    public Money Fee { get; private set; } = new(0);
    public string Status { get; private set; } = "Scheduled";

    private Appointment() { }

    public Appointment(int patientId, DateTime dateTime, Money fee)
    {
        if (dateTime < DateTime.UtcNow.AddMinutes(-5))
            throw new ArgumentException("Cannot book appointment in the past");
        PatientId = patientId;
        DateTime = dateTime;
        Fee = fee;
    }

    public void Cancel()
    {
        if (Status == "Completed") throw new InvalidOperationException("Cannot cancel completed appointment");
        Status = "Cancelled";
    }

    public void Complete() => Status = "Completed";
}
