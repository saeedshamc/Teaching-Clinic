using CqrsMediatr132.Models;

namespace CqrsMediatr132;

public static class PatientStore
{
    public static List<Patient> Patients { get; } = new()
    {
        new Patient { Id = 1, Name = "Ali", Age = 30, Email = "ali@test.com" },
        new Patient { Id = 2, Name = "Sara", Age = 25, Email = "sara@test.com" },
        new Patient { Id = 3, Name = "Reza", Age = 40 }
    };

    private static int _nextId = 4;
    public static int GetNextId() => _nextId++;
}
