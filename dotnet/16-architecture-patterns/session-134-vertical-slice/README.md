# جلسه ۱۳۴ — Vertical Slice Architecture

## اهداف یادگیری
- Vertical Slice چیست
- Feature-based organization
- vs Layered/Clean Architecture
- Self-contained features
- When to use Vertical Slice

## پیش‌نیازها
- جلسات ۱۳۱ و ۱۳۲

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Vertical Slice چیست؟

هر feature یک slice عمودی کامل است — از UI تا database:

```
Traditional (Layers):          Vertical Slice (Features):
┌─────┐                        ┌─────────────┐
│  UI │                        │  Feature 1  │
├─────┤                        │  (all layers)│
│ API │                        ├─────────────┤
├─────┤                        │  Feature 2  │
│ BL  │                        │  (all layers)│
├─────┤                        ├─────────────┤
│ DAL │                        │  Feature 3  │
└─────┘                        │  (all layers)│
                               └─────────────┘
```

## ۲. Structure

```
Features/
├── Patients/
│   ├── Commands/
│   │   ├── CreatePatient.cs      ← command + handler + model
│   │   ├── UpdatePatient.cs
│   │   └── DeletePatient.cs
│   └── Queries/
│       ├── GetPatients.cs        ← query + handler
│       └── GetPatientById.cs
├── Appointments/
│   ├── Commands/
│   │   └── CreateAppointment.cs
│   └── Queries/
│       └── GetAppointments.cs
└── Shared/
    └── AppDbContext.cs
```

## ۳. Feature Example

```csharp
// Features/Patients/Commands/CreatePatient.cs
public class Patient { ... }

public record CreatePatientCommand(string Name, int Age, string? Email);

public class CreatePatientHandler
{
    private readonly AppDbContext _db;
    public CreatePatientHandler(AppDbContext db) => _db = db;

    public async Task<Patient> Handle(CreatePatientCommand command)
    {
        var patient = new Patient { ... };
        _db.Patients.Add(patient);
        await _db.SaveChangesAsync();
        return patient;
    }
}
```

هر feature self-contained — command, handler, model, validation همه در یک place.

## ۴. vs Clean Architecture

| Aspect | Clean Architecture | Vertical Slice |
|---|---|---|
| Organization | By layer | By feature |
| Coupling | Cross-cutting | Feature-isolated |
| Scalability | Good for large teams | Good for small-medium |
| Learning curve | Steeper | Simpler |
| Best for | Complex domains | CRUD-heavy apps |

## ۵. Benefits

- Features are independent
- Easy to find code (by feature)
- Minimal coupling between features
- Fast development for CRUD
- Clear ownership

## ۶. Drawbacks

- Code duplication across features
- Harder for cross-cutting concerns
- May not scale to very large systems
- Shared logic needs careful extraction

## ۷. When to use

- Small to medium applications
- CRUD-heavy systems
- Rapid prototyping
- Teams that prefer feature ownership
- Microservices preparation

## ۸. پروژهٔ این جلسه

- Patient feature (Commands + Queries)
- Appointment feature (Commands + Queries)
- EF Core InMemory database
- Self-contained slices

## جمع‌بندی
- Vertical Slice = feature-based organization
- Each feature = complete vertical slice
- Self-contained commands/queries/handlers
- Simpler than Clean Architecture for CRUD
- جلسهٔ بعد: CLR Internals
