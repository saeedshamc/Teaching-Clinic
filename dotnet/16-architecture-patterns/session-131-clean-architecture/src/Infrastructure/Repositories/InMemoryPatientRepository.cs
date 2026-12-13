using CleanArch131.Application.Interfaces;
using CleanArch131.Domain;

namespace CleanArch131.Infrastructure.Repositories;

public class InMemoryPatientRepository : IPatientRepository
{
    private readonly List<Patient> _patients = new();
    private int _nextId = 1;

    public Task<IEnumerable<Patient>> GetAllAsync() => Task.FromResult<IEnumerable<Patient>>(_patients);
    public Task<Patient?> GetByIdAsync(int id) => Task.FromResult(_patients.FirstOrDefault(p => p.Id == id));

    public Task<Patient> AddAsync(Patient patient)
    {
        patient.Id = _nextId++;
        _patients.Add(patient);
        return Task.FromResult(patient);
    }

    public Task UpdateAsync(Patient patient)
    {
        var existing = _patients.FirstOrDefault(p => p.Id == patient.Id);
        if (existing != null)
        {
            existing.Name = patient.Name;
            existing.Age = patient.Age;
            existing.Email = patient.Email;
        }
        return Task.CompletedTask;
    }

    public Task DeleteAsync(int id)
    {
        _patients.RemoveAll(p => p.Id == id);
        return Task.CompletedTask;
    }
}
