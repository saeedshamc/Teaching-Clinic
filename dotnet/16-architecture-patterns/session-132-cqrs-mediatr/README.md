# جلسه ۱۳۲ — CQRS و MediatR

## اهداف یادگیری
- CQRS (Command Query Responsibility Segregation)
- Commands vs Queries
- MediatR library
- IRequest و IRequestHandler
- Separating read و write models

## پیش‌نیازها
- جلسهٔ ۱۳۱

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. CQRS چیست؟

جدا کردن read و write operations:

```
Commands (Write) → Change state
Queries (Read)  → Return data
```

## ۲. Commands

```csharp
public record CreatePatientCommand(string Name, int Age, string? Email)
    : IRequest<Patient>;

public class CreatePatientHandler : IRequestHandler<CreatePatientCommand, Patient>
{
    public Task<Patient> Handle(CreatePatientCommand request, CancellationToken ct)
    {
        var patient = new Patient { Name = request.Name, Age = request.Age };
        // save to database
        return Task.FromResult(patient);
    }
}
```

## ۳. Queries

```csharp
public record GetAllPatientsQuery : IRequest<List<Patient>>;

public class GetAllPatientsHandler : IRequestHandler<GetAllPatientsQuery, List<Patient>>
{
    public Task<List<Patient>> Handle(GetAllPatientsQuery request, CancellationToken ct) =>
        Task.FromResult(PatientStore.Patients.ToList());
}
```

## ۴. MediatR Setup

```csharp
var services = new ServiceCollection();
services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(typeof(Program).Assembly));
var provider = services.BuildServiceProvider();
var mediator = provider.GetRequiredService<IMediator>();
```

## ۵. Sending Commands و Queries

```csharp
// Query
var patients = await mediator.Send(new GetAllPatientsQuery());

// Command
var patient = await mediator.Send(new CreatePatientCommand("Ali", 30, "ali@test.com"));
```

## ۶. Benefits CQRS

- Separation of concerns
- Independent scaling (read/write)
- Different models for read/write
- Easier testing
- Event-driven architecture ready

## ۷. MediatR Features

- `IRequest<T>` — request with response
- `IRequest` — request without response (fire and forget)
- `INotification` — pub/sub pattern
- Pipeline behaviors — cross-cutting concerns
- `ISender` vs `IPublisher`

## 8. Pipeline Behaviors

```csharp
public class LoggingBehavior<TRequest, TResponse> : IPipelineBehavior<TRequest, TResponse>
{
    public async Task<TResponse> Handle(TRequest request, RequestHandlerDelegate<TResponse> next, CancellationToken ct)
    {
        Console.WriteLine($"Handling {typeof(TRequest).Name}");
        var response = await next();
        Console.WriteLine($"Handled {typeof(TRequest).Name}");
        return response;
    }
}
```

## 9. When to use CQRS

- Complex domains with different read/write needs
- High-read, low-write scenarios
- Event sourcing
- Microservices

**Not for:** Simple CRUD apps — overhead not worth it.

## 10. پروژهٔ این جلسه

- Patient CQRS with MediatR
- Commands: Create, Update, Delete
- Queries: GetAll, GetById, GetAdults
- Pipeline behavior example

## جمع‌بندی
- CQRS = separate read/write
- MediatR = mediator pattern implementation
- IRequest/IRequestHandler = command/query pattern
- Pipeline behaviors = cross-cutting
- جلسهٔ بعد: DDD مقدمه
