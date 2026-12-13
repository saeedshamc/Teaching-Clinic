# جلسه ۱۳۱ — Clean Architecture

## اهداف یادگیری
- Clean Architecture چیست
- لایه‌های معماری: Domain, Application, Infrastructure, Presentation
- Dependency Rule
- Separation of Concerns
- Why Clean Architecture

## پیش‌نیازها
- جلسات OOP و Design Patterns

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Clean Architecture چیست؟

معماری که business logic را از frameworks و details جدا می‌کند:

```
┌─────────────────────────────────────┐
│         Presentation (UI/API)       │ ← outermost
├─────────────────────────────────────┤
│         Infrastructure              │
├─────────────────────────────────────┤
│         Application                 │
├─────────────────────────────────────┤
│         Domain (Core)               │ ← innermost
└─────────────────────────────────────┘
```

## ۲. لایه‌ها

### Domain (Core)

```csharp
public class Patient
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Age { get; set; }

    public bool IsValid() => !string.IsNullOrWhiteSpace(Name) && Age >= 0;
}
```

Business entities — no dependencies.

### Application

```csharp
public interface IPatientRepository { ... }
public interface IEmailService { ... }

public class PatientService
{
    private readonly IPatientRepository _repository;
    private readonly IEmailService _emailService;

    public async Task<Patient> CreatePatientAsync(Patient patient)
    {
        if (!patient.IsValid()) throw new ArgumentException();
        var created = await _repository.AddAsync(patient);
        await _emailService.SendWelcomeEmailAsync(patient.Email, patient.Name);
        return created;
    }
}
```

Use cases + interfaces — depends on Domain only.

### Infrastructure

```csharp
public class InMemoryPatientRepository : IPatientRepository { ... }
public class ConsoleEmailService : IEmailService { ... }
public class SqlPatientRepository : IPatientRepository { ... }
```

Implementations — depends on Application interfaces.

### Presentation

```csharp
// Wire everything together
IPatientRepository repo = new SqlPatientRepository(connectionString);
IEmailService email = new SmtpEmailService();
var service = new PatientService(repo, email);
```

Entry point — depends on all layers.

## ۳. Dependency Rule

Dependencies فقط به داخل — outer layers depend on inner, never reverse:

```
Presentation → Application → Domain
Infrastructure → Application → Domain
```

Domain knows nothing about other layers.

## ۴. Benefits

- Testable — mock interfaces
- Flexible — swap implementations
- Maintainable — clear boundaries
- Independent — frameworks don't leak into domain

## ۵. vs Traditional Layered

| Traditional | Clean Architecture |
|---|---|
| UI → Business → Data | Domain at center |
| Dependencies flow down | Dependencies flow inward |
| Frameworks everywhere | Frameworks at edges |
| Hard to test | Easy to test |

## ۶. پروژهٔ این جلسه

- Domain entities
- Application services + interfaces
- Infrastructure implementations
- Presentation layer
- Manual DI wiring

## جمع‌بندی
- Clean Architecture = domain-centric
- 4 layers: Domain, Application, Infrastructure, Presentation
- Dependency rule = inward only
- Testable and flexible
- جلسهٔ بعد: CQRS و MediatR
