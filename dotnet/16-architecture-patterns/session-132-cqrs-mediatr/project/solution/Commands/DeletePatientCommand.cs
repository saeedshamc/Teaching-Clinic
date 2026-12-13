using MediatR;

namespace CqrsMediatr132.Commands;

public record DeletePatientCommand(int Id) : IRequest<bool>;

public class DeletePatientHandler : IRequestHandler<DeletePatientCommand, bool>
{
    public Task<bool> Handle(DeletePatientCommand request, CancellationToken ct)
    {
        var patient = PatientStore.Patients.FirstOrDefault(p => p.Id == request.Id);
        if (patient == null) return Task.FromResult(false);
        PatientStore.Patients.Remove(patient);
        return Task.FromResult(true);
    }
}
