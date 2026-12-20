namespace ClinicWorker150.Models;

public record NotificationJob(
    int PatientId,
    string PatientName,
    string Message,
    DateTimeOffset EnqueuedAt);
