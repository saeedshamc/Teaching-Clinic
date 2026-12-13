using CqrsMediatr132.Models;
using MediatR;

namespace CqrsMediatr132.Queries;

public record GetPatientByIdQuery(int Id) : IRequest<Patient?>;

public class GetPatientByIdHandler : IRequestHandler<GetPatientByIdQuery, Patient?>
{
    public Task<Patient?> Handle(GetPatientByIdQuery request, CancellationToken ct) =>
        Task.FromResult(PatientStore.Patients.FirstOrDefault(p => p.Id == request.Id));
}
