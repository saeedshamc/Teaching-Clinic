using CqrsMediatr132.Models;
using MediatR;

namespace CqrsMediatr132.Commands;

public record UpdatePatientCommand(int Id, string Name, int Age) : IRequest<Patient?>;

public class UpdatePatientHandler : IRequestHandler<UpdatePatientCommand, Patient?>
{
    public Task<Patient?> Handle(UpdatePatientCommand request, CancellationToken ct)
    {
        var patient = PatientStore.Patients.FirstOrDefault(p => p.Id == request.Id);
        if (patient == null) return Task.FromResult<Patient?>(null);
        patient.Name = request.Name;
        patient.Age = request.Age;
        return Task.FromResult<Patient?>(patient);
    }
}
