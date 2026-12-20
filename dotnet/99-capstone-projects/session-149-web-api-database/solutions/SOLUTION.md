# راه‌حل تمرین‌های Capstone — وب API

## آسان
```csharp
app.MapGet("/api/patients/search", async (string name, ClinicDbContext db) =>
    await db.Patients.Where(p => p.Name.Contains(name)).ToListAsync());
```

## متوسط
```csharp
app.MapGet("/api/patients", async (int page = 1, int pageSize = 10, ClinicDbContext db) =>
    await db.Patients.OrderBy(p => p.Id)
        .Skip((page - 1) * pageSize).Take(pageSize).ToListAsync());
```

## سخت
```csharp
public interface IPatientRepository { Task<List<Patient>> GetAllAsync(); /* ... */ }
public class PatientRepository : IPatientRepository { /* DbContext encapsulated */ }
// در Program.cs: builder.Services.AddScoped<IPatientRepository, PatientRepository>();
```
