# پاسخ تمرین‌های جلسه ۱۳۲

1. Command Query Responsibility Segregation — separate read/write
2. Command = change state؛ Query = return data
3. Mediator library — decouples requests from handlers
4. `record CreatePatientCommand(...) : IRequest<Patient>` + handler
5. `record GetPatientsQuery : IRequest<List<Patient>>` + handler
6. `IPipelineBehavior<TRequest,TResponse>` wrapping `next()` call
