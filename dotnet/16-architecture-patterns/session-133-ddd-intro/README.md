# جلسه ۱۳۳ — Domain-Driven Design مقدمه

## اهداف یادگیری
- DDD چیست
- Entities, Value Objects, Domain Services
- Aggregates و Invariants
- Ubiquitous Language
- Bounded Contexts
- Why DDD for complex domains

## پیش‌نیازها
- جلسات OOP و Architecture

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. DDD چیست؟

Domain-Driven Design = رویکردی که business domain را در مرکز قرار می‌دهد:

- **Ubiquitous Language**: زبان مشترک بین developers و domain experts
- **Bounded Contexts**: مرزهای مشخص برای مدل‌ها
- **Entities**: Objects با identity
- **Value Objects**: Objects بدون identity
- **Domain Services**: Business logic که به entity خاصی تعلق ندارد
- **Aggregates**: Groups of entities با consistency boundary

## ۲. Entities vs Value Objects

```csharp
// Entity — has identity
public class Patient
{
    public int Id { get; private set; }  // identity
    public string Name { get; private set; }
    public int Age { get; private set; }
}

// Value Object — no identity, equality by value
public record Email
{
    public string Value { get; }
    public Email(string value)
    {
        if (!value.Contains('@')) throw new ArgumentException();
        Value = value;
    }
}
```

## ۳. Value Objects

```csharp
public record Money
{
    public decimal Amount { get; }
    public string Currency { get; }

    public Money(decimal amount, string currency = "USD")
    {
        if (amount < 0) throw new ArgumentException();
        Amount = amount;
        Currency = currency;
    }

    public Money Add(Money other)
    {
        if (Currency != other.Currency) throw new InvalidOperationException();
        return new Money(Amount + other.Amount, Currency);
    }
}
```

Value Objects:
- Immutable
- Equality by value
- Self-validating
- No identity

## 4. Entities با Encapsulation

```csharp
public class Patient
{
    public int Id { get; private set; }
    public string Name { get; private set; } = "";
    public int Age { get; private set; }
    public Email? Email { get; private set; }

    private Patient() { } // For EF Core

    public Patient(string name, int age, string? email = null)
    {
        if (string.IsNullOrWhiteSpace(name)) throw new ArgumentException();
        if (age < 0 || age > 150) throw new ArgumentException();
        Name = name;
        Age = age;
        Email = email != null ? new Email(email) : null;
    }

    public void AddAppointment(Appointment appointment) { ... }
    public bool CanBookAppointment(DateTime dateTime) { ... }
}
```

## 5. Domain Services

Business logic که به یک entity خاص تعلق ندارد:

```csharp
public class AppointmentScheduler
{
    public bool CanSchedule(Patient patient, DateTime dateTime, int existingAppointments)
    {
        if (!patient.CanBookAppointment(dateTime)) return false;
        if (existingAppointments >= 5) return false;
        if (dateTime.Hour < 8 || dateTime.Hour > 18) return false;
        return true;
    }
}
```

## 6. Aggregates

Group of entities که با هم consistency را حفظ می‌کنند:

```
Patient (Aggregate Root)
├── Appointments (Entities)
└── MedicalRecords (Entities)
```

Rules:
- External code فقط با Aggregate Root کار می‌کند
- Invariants داخل aggregate حفظ می‌شوند
- Transaction boundary = aggregate boundary

## 7. Ubiquitous Language

استفاده از زبان domain در کد:

```csharp
// BAD — technical language
public void ProcessItem(Item i) { ... }

// GOOD — domain language
public void BookAppointment(Patient patient, DateTime dateTime) { ... }
public void CancelPrescription(Prescription prescription) { ... }
```

## 8. Bounded Contexts

مرزهای مدل — هر context مدل خودش را دارد:

```
Hospital Context          Billing Context
├── Patient               ├── Patient (different model)
├── Appointment           ├── Invoice
├── MedicalRecord         ├── Payment
└── Prescription          └── InsuranceClaim
```

## 9. DDD vs Anemic Model

| Anemic | Rich Domain |
|---|---|
| Entities = data only | Entities = behavior + data |
| Logic in services | Logic in domain |
| Public setters | Encapsulated state |
| No invariants | Invariants enforced |

## 10. پروژهٔ این جلسه

- Patient entity با encapsulation
- Value Objects (Email, Money)
- Appointment entity
- Domain service (AppointmentScheduler)
- Application service

## جمع‌بندی
- DDD = domain-centric design
- Entities have identity, Value Objects don't
- Domain services for cross-entity logic
- Aggregates maintain consistency
- Ubiquitous language = shared vocabulary
- جلسهٔ بعد: Vertical Slice
