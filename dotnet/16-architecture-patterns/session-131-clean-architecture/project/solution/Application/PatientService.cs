using CleanArch131.Application.Interfaces;
using CleanArch131.Domain;

namespace CleanArch131.Application;

public class PatientService
{
    private readonly IPatientRepository _repository;
    private readonly IEmailService _emailService;

    public PatientService(IPatientRepository repository, IEmailService emailService)
    {
        _repository = repository;
        _emailService = emailService;
    }

    public async Task<IEnumerable<Patient>> GetAllPatientsAsync() => await _repository.GetAllAsync();
    public async Task<Patient?> GetPatientAsync(int id) => await _repository.GetByIdAsync(id);

    public async Task<Patient> CreatePatientAsync(Patient patient)
    {
        if (!patient.IsValid()) throw new ArgumentException("Invalid patient data");
        var created = await _repository.AddAsync(patient);
        if (!string.IsNullOrEmpty(patient.Email))
            await _emailService.SendWelcomeEmailAsync(patient.Email, patient.Name);
        return created;
    }

    public async Task DeletePatientAsync(int id) => await _repository.DeleteAsync(id);
}
