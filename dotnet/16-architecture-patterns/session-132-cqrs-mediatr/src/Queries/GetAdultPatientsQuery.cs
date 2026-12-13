using CqrsMediatr132.Models;
using MediatR;

namespace CqrsMediatr132.Queries;

public record GetAdultPatientsQuery(int MinAge) : IRequest<List<Patient>>;

public class GetAdultPatientsHandler : IRequestHandler<GetAdultPatientsQuery, List<Patient>>
{
    public Task<List<Patient>> Handle(GetAdultPatientsQuery request, CancellationToken ct) =>
        Task.FromResult(PatientStore.Patients.Where(p => p.Age >= request.MinAge).ToList());
}
