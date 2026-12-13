using CqrsMediatr132.Models;
using MediatR;

namespace CqrsMediatr132.Queries;

public record GetAllPatientsQuery : IRequest<List<Patient>>;

public class GetAllPatientsHandler : IRequestHandler<GetAllPatientsQuery, List<Patient>>
{
    public Task<List<Patient>> Handle(GetAllPatientsQuery request, CancellationToken ct) =>
        Task.FromResult(PatientStore.Patients.ToList());
}
