using CqrsMediatr132.Models;
using MediatR;

namespace CqrsMediatr132.Commands;

public record CreatePatientCommand(string Name, int Age, string? Email) : IRequest<Patient>;

public class CreatePatientHandler : IRequestHandler<CreatePatientCommand, Patient>
{
    public Task<Patient> Handle(CreatePatientCommand request, CancellationToken ct)
    {
        var patient = new Patient
        {
            Id = PatientStore.GetNextId(),
            Name = request.Name,
            Age = request.Age,
            Email = request.Email
        };
        PatientStore.Patients.Add(patient);
        return Task.FromResult(patient);
    }
}
